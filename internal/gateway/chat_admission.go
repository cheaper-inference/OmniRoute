package gateway

import (
	"net/http"
	"os"
	"strconv"
	"strings"
	"sync"
	"time"
)

const (
	defaultChatLargeBodyBytes   = 256 * 1024
	defaultChatMaxHeavyInFlight = 1
	defaultChatAdmissionWaitMs  = 15000
)

type chatAdmissionController struct {
	sem            chan struct{}
	largeBodyBytes int64
	queueWait      time.Duration
}

func parsePositiveEnvInt64(key string, fallback int64) int64 {
	raw := strings.TrimSpace(os.Getenv(key))
	if raw == "" {
		return fallback
	}
	v, err := strconv.ParseInt(raw, 10, 64)
	if err != nil || v <= 0 {
		return fallback
	}
	return v
}

func parseNonNegativeEnvInt64(key string, fallback int64) int64 {
	raw := strings.TrimSpace(os.Getenv(key))
	if raw == "" {
		return fallback
	}
	v, err := strconv.ParseInt(raw, 10, 64)
	if err != nil || v < 0 {
		return fallback
	}
	return v
}

func newChatAdmissionController(maxInFlight int, largeBodyBytes int64, queueWait time.Duration) *chatAdmissionController {
	if maxInFlight <= 0 {
		maxInFlight = defaultChatMaxHeavyInFlight
	}
	if largeBodyBytes <= 0 {
		largeBodyBytes = defaultChatLargeBodyBytes
	}
	if queueWait < 0 {
		queueWait = 0
	}
	return &chatAdmissionController{
		sem:            make(chan struct{}, maxInFlight),
		largeBodyBytes: largeBodyBytes,
		queueWait:      queueWait,
	}
}

var (
	processChatAdmissionOnce sync.Once
	processChatAdmission     *chatAdmissionController
)

func getProcessChatAdmission() *chatAdmissionController {
	processChatAdmissionOnce.Do(func() {
		maxInFlight := int(parsePositiveEnvInt64("OMNIROUTE_CHAT_MAX_HEAVY_IN_FLIGHT", defaultChatMaxHeavyInFlight))
		largeBodyBytes := parsePositiveEnvInt64("OMNIROUTE_CHAT_LARGE_BODY_BYTES", defaultChatLargeBodyBytes)
		waitMs := parseNonNegativeEnvInt64("OMNIROUTE_CHAT_ADMISSION_QUEUE_MS", defaultChatAdmissionWaitMs)
		processChatAdmission = newChatAdmissionController(maxInFlight, largeBodyBytes, time.Duration(waitMs)*time.Millisecond)
	})
	return processChatAdmission
}

func (c *chatAdmissionController) acquire(r *http.Request) (release func(), admitted bool) {
	if c == nil || r == nil || r.ContentLength < c.largeBodyBytes {
		return nil, true
	}

	select {
	case c.sem <- struct{}{}:
		var once sync.Once
		return func() {
			once.Do(func() { <-c.sem })
		}, true
	default:
	}

	if c.queueWait <= 0 {
		return nil, false
	}

	timer := time.NewTimer(c.queueWait)
	defer timer.Stop()

	select {
	case c.sem <- struct{}{}:
		var once sync.Once
		return func() {
			once.Do(func() { <-c.sem })
		}, true
	case <-timer.C:
		return nil, false
	case <-r.Context().Done():
		return nil, false
	}
}

// admitChatRequest enforces heavyweight body admission before reading r.Body.
// Mirrors src/shared/middleware/withChatAdmission.ts for /v1/messages and /v1/chat/completions.
func (g *Gateway) admitChatRequest(w http.ResponseWriter, r *http.Request) (func(), bool) {
	ctrl := getProcessChatAdmission()
	if g != nil && g.chatAdmission != nil {
		ctrl = g.chatAdmission
	}
	release, admitted := ctrl.acquire(r)
	if !admitted {
		w.Header().Set("Retry-After", "2")
		writeJSONError(w, http.StatusServiceUnavailable, "Server busy handling large request bodies", &ErrorBodyClassification{
			Type: "server_error",
			Code: "chat_admission_busy",
		})
		return nil, false
	}
	return release, true
}

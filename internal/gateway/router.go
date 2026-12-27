package gateway

import (
	"encoding/json"
	"fmt"
	"log/slog"
	"net/http"
	"net/url"
	"strings"
	"sync"

	"github.com/go-chi/chi/v5"
)

const (
	goHealthSubpath  = "_go_health"
	corsAllowMethods = "GET, POST, PUT, DELETE, PATCH, OPTIONS"
	corsAllowHeaders = "Content-Type, Authorization, x-api-key, anthropic-version, x-omniroute-connection, x-omniroute-allow-cross-version-fallback, X-OmniRoute-Lease-Owner, X-OmniRoute-Lease-Generation, x-internal-test, accept"
)

type healthResponse struct {
	Status  string `json:"status"`
	Runtime string `json:"runtime"`
}

type errorEnvelope struct {
	Error any `json:"error"`
}

type methodNotAllowedDetail struct {
	Message string `json:"message"`
	Type    string `json:"type"`
	Code    string `json:"code"`
}

type notFoundDetail struct {
	Message string `json:"message"`
	Type    string `json:"type"`
	Code    string `json:"code"`
	Path    string `json:"path"`
}

type trackingResponseWriter struct {
	http.ResponseWriter
	wroteHeader bool
}

func (tw *trackingResponseWriter) WriteHeader(code int) {
	tw.wroteHeader = true
	tw.ResponseWriter.WriteHeader(code)
}

func (tw *trackingResponseWriter) Write(b []byte) (int, error) {
	tw.wroteHeader = true
	return tw.ResponseWriter.Write(b)
}

func (tw *trackingResponseWriter) Unwrap() http.ResponseWriter {
	return tw.ResponseWriter
}

var (
	defaultChiOnce   sync.Once
	defaultChiRouter chi.Router
)

// NormalizePath cleans catch-all route segments without trimming whitespace
// and returns the normalized subpath and canonical "/api/v1" path.
func NormalizePath(segments []string) (subpath string, canonicalPath string) {
	cleanSegments := make([]string, 0, len(segments))
	for _, seg := range segments {
		trimmed := strings.Trim(seg, "/")
		if trimmed == "" {
			continue
		}
		cleanSegments = append(cleanSegments, trimmed)
	}

	subpath = strings.Join(cleanSegments, "/")
	if subpath == "" {
		return "", "/api/v1"
	}
	return subpath, "/api/v1/" + subpath
}

// NewRouter constructs the chi router for /api/v1/* endpoints.
// If gw is nil, inference and /models handlers lazily call initDefaultGateway(),
// while /_go_health and 404/405 paths never initialize SQLite or background workers.
func NewRouter(gw *Gateway) chi.Router {
	r := chi.NewRouter()
	r.Use(panicRecoveryMiddleware)
	r.Use(corsMiddleware)

	r.HandleFunc("/api/v1/"+goHealthSubpath, func(w http.ResponseWriter, req *http.Request) {
		serveHealth(w, req.Method)
	})

	r.HandleFunc("/api/v1/chat/completions", func(w http.ResponseWriter, req *http.Request) {
		switch req.Method {
		case http.MethodPost, http.MethodOptions:
			gw.handleChatCompletions(w, req)
		default:
			w.Header().Set("Allow", "POST, OPTIONS")
			writeMethodNotAllowed(w, req.Method)
		}
	})

	r.HandleFunc("/api/v1/messages", func(w http.ResponseWriter, req *http.Request) {
		switch req.Method {
		case http.MethodPost, http.MethodOptions:
			gw.handleMessages(w, req)
		default:
			w.Header().Set("Allow", "POST, OPTIONS")
			writeMethodNotAllowed(w, req.Method)
		}
	})

	r.HandleFunc("/api/v1/models", func(w http.ResponseWriter, req *http.Request) {
		switch req.Method {
		case http.MethodGet, http.MethodHead, http.MethodOptions:
			gw.handleModels(w, req)
		default:
			w.Header().Set("Allow", "GET, HEAD, OPTIONS")
			writeMethodNotAllowed(w, req.Method)
		}
	})

	r.MethodNotAllowed(func(w http.ResponseWriter, req *http.Request) {
		canonicalPath := req.URL.Path
		switch canonicalPath {
		case "/api/v1/" + goHealthSubpath, "/api/v1/models":
			w.Header().Set("Allow", "GET, HEAD, OPTIONS")
		case "/api/v1/chat/completions", "/api/v1/messages":
			w.Header().Set("Allow", "POST, OPTIONS")
		default:
			w.Header().Set("Allow", "DELETE, GET, HEAD, OPTIONS, PATCH, POST, PUT")
		}
		writeMethodNotAllowed(w, req.Method)
	})

	r.NotFound(func(w http.ResponseWriter, req *http.Request) {
		serveUnmatchedV1(w, req.Method, req.URL.Path)
	})

	return r
}

func getDefaultRouter() chi.Router {
	defaultChiOnce.Do(func() {
		defaultChiRouter = NewRouter(nil)
	})
	return defaultChiRouter
}

// ServeV1 handles Go-routed /api/v1/* endpoints and the JSON 404 fallback.
func ServeV1(w http.ResponseWriter, r *http.Request, segments []string) {
	_, canonicalPath := NormalizePath(segments)
	if r == nil {
		r = &http.Request{
			Method: "",
			URL:    &url.URL{Path: canonicalPath},
		}
	} else {
		cloned := r.Clone(r.Context())
		if cloned.URL == nil {
			cloned.URL = &url.URL{Path: canonicalPath}
		} else {
			urlCopy := *cloned.URL
			urlCopy.Path = canonicalPath
			cloned.URL = &urlCopy
		}
		r = cloned
	}

	getDefaultRouter().ServeHTTP(w, r)
}

func panicRecoveryMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		tw := &trackingResponseWriter{ResponseWriter: w}
		defer func() {
			if rec := recover(); rec != nil {
				slog.Error("gateway: panic recovered", "panic", fmt.Sprintf("%v", rec), "path", r.URL.Path)
				if !tw.wroteHeader {
					errBody := BuildErrorBody(http.StatusInternalServerError, "Internal server error", nil, nil)
					writeJSON(tw, r.Method, http.StatusInternalServerError, errBody)
				}
			}
		}()
		next.ServeHTTP(tw, r)
	})
}

func corsMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		setCORSHeaders(w)
		next.ServeHTTP(w, r)
	})
}

func serveUnmatchedV1(w http.ResponseWriter, method, canonicalPath string) {
	switch method {
	case http.MethodOptions:
		w.WriteHeader(http.StatusNoContent)
	case http.MethodGet, http.MethodPost, http.MethodPut, http.MethodPatch, http.MethodDelete, http.MethodHead:
		writeJSON(w, method, http.StatusNotFound, errorEnvelope{
			Error: notFoundDetail{
				Message: "Unknown API route: " + canonicalPath,
				Type:    "not_found",
				Code:    "unknown_route",
				Path:    canonicalPath,
			},
		})
	default:
		w.Header().Set("Allow", "DELETE, GET, HEAD, OPTIONS, PATCH, POST, PUT")
		writeMethodNotAllowed(w, method)
	}
}

func serveHealth(w http.ResponseWriter, method string) {
	switch method {
	case http.MethodOptions:
		w.WriteHeader(http.StatusNoContent)
	case http.MethodGet, http.MethodHead:
		w.Header().Set("Cache-Control", "no-store")
		writeJSON(w, method, http.StatusOK, healthResponse{
			Status:  "ok",
			Runtime: "go",
		})
	default:
		w.Header().Set("Allow", "GET, HEAD, OPTIONS")
		writeMethodNotAllowed(w, method)
	}
}

func setCORSHeaders(w http.ResponseWriter) {
	h := w.Header()
	h.Set("Access-Control-Allow-Methods", corsAllowMethods)
	h.Set("Access-Control-Allow-Headers", corsAllowHeaders)
}

func writeMethodNotAllowed(w http.ResponseWriter, method string) {
	writeJSON(w, method, http.StatusMethodNotAllowed, errorEnvelope{
		Error: methodNotAllowedDetail{
			Message: "Method not allowed",
			Type:    "invalid_request_error",
			Code:    "method_not_allowed",
		},
	})
}

func writeJSON(w http.ResponseWriter, method string, status int, payload any) {
	body, err := json.Marshal(payload)
	if err != nil {
		body = []byte(`{"error":{"message":"Internal server error","type":"internal_error","code":"internal_error"}}`)
		status = http.StatusInternalServerError
	}

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	if method == http.MethodHead {
		return
	}
	_, _ = w.Write(body)
}

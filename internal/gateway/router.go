package gateway

import (
	"encoding/json"
	"net/http"
	"strings"
)

const (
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

// ServeV1 handles Go-routed /api/v1/* endpoints and the JSON 404 fallback.
func ServeV1(w http.ResponseWriter, r *http.Request, segments []string) {
	setCORSHeaders(w)

	method := ""
	if r != nil {
		method = r.Method
	}

	subpath, canonicalPath := NormalizePath(segments)
	if subpath == "_go_health" {
		serveHealth(w, method)
		return
	}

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

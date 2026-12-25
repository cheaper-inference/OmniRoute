package gateway

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
)

const (
	expectedCORSAllowMethods = "GET, POST, PUT, DELETE, PATCH, OPTIONS"
	expectedCORSAllowHeaders = "Content-Type, Authorization, x-api-key, anthropic-version, x-omniroute-connection, x-omniroute-allow-cross-version-fallback, X-OmniRoute-Lease-Owner, X-OmniRoute-Lease-Generation, x-internal-test, accept"
)

type apiErrorEnvelope struct {
	Error struct {
		Message string `json:"message"`
		Type    string `json:"type"`
		Code    string `json:"code"`
		Path    string `json:"path"`
	} `json:"error"`
}

func assertCORSHeaders(t *testing.T, headers http.Header) {
	t.Helper()
	if got := headers.Get("Access-Control-Allow-Methods"); got != expectedCORSAllowMethods {
		t.Fatalf("Access-Control-Allow-Methods = %q, want %q", got, expectedCORSAllowMethods)
	}
	if got := headers.Get("Access-Control-Allow-Headers"); got != expectedCORSAllowHeaders {
		t.Fatalf("Access-Control-Allow-Headers = %q, want %q", got, expectedCORSAllowHeaders)
	}
	if got := headers.Get("Access-Control-Allow-Origin"); got != "" {
		t.Fatalf("Access-Control-Allow-Origin = %q, want empty (owned by src/proxy.ts)", got)
	}
}

func assertMethodNotAllowedJSON(t *testing.T, body []byte) {
	t.Helper()
	var env apiErrorEnvelope
	if err := json.Unmarshal(body, &env); err != nil {
		t.Fatalf("failed to decode 405 JSON body %q: %v", string(body), err)
	}
	if env.Error.Type != "invalid_request_error" {
		t.Fatalf("error.type = %q, want %q", env.Error.Type, "invalid_request_error")
	}
	if env.Error.Code != "method_not_allowed" {
		t.Fatalf("error.code = %q, want %q", env.Error.Code, "method_not_allowed")
	}
	if env.Error.Message != "Method not allowed" {
		t.Fatalf("error.message = %q, want %q", env.Error.Message, "Method not allowed")
	}
}

func TestNormalizePath(t *testing.T) {
	cases := []struct {
		name              string
		segments          []string
		wantSubpath       string
		wantCanonicalPath string
	}{
		{
			name:              "nil segments",
			segments:          nil,
			wantSubpath:       "",
			wantCanonicalPath: "/api/v1",
		},
		{
			name:              "empty slice",
			segments:          []string{},
			wantSubpath:       "",
			wantCanonicalPath: "/api/v1",
		},
		{
			name:              "only empty and slash segments",
			segments:          []string{"", "/", "//"},
			wantSubpath:       "",
			wantCanonicalPath: "/api/v1",
		},
		{
			name:              "single health segment",
			segments:          []string{"_go_health"},
			wantSubpath:       "_go_health",
			wantCanonicalPath: "/api/v1/_go_health",
		},
		{
			name:              "leading and trailing slashes trimmed",
			segments:          []string{"/_go_health/"},
			wantSubpath:       "_go_health",
			wantCanonicalPath: "/api/v1/_go_health",
		},
		{
			name:              "multi-segment drops empty entries",
			segments:          []string{"/foo/", "", "//bar//", "/", "baz"},
			wantSubpath:       "foo/bar/baz",
			wantCanonicalPath: "/api/v1/foo/bar/baz",
		},
		{
			name:              "whitespace-padded segment is not trimmed",
			segments:          []string{" _go_health "},
			wantSubpath:       " _go_health ",
			wantCanonicalPath: "/api/v1/ _go_health ",
		},
	}

	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			subpath, canonicalPath := NormalizePath(tc.segments)
			if subpath != tc.wantSubpath {
				t.Fatalf("subpath = %q, want %q", subpath, tc.wantSubpath)
			}
			if canonicalPath != tc.wantCanonicalPath {
				t.Fatalf("canonicalPath = %q, want %q", canonicalPath, tc.wantCanonicalPath)
			}
		})
	}
}

func TestServeV1Health(t *testing.T) {
	t.Run("GET /api/v1/_go_health", func(t *testing.T) {
		req := httptest.NewRequest(http.MethodGet, "http://localhost:20128/api/v1/_go_health", nil)
		rec := httptest.NewRecorder()

		ServeV1(rec, req, []string{"_go_health"})

		if rec.Code != http.StatusOK {
			t.Fatalf("status = %d, want %d", rec.Code, http.StatusOK)
		}
		if got := rec.Header().Get("Content-Type"); got != "application/json" {
			t.Fatalf("Content-Type = %q, want %q", got, "application/json")
		}
		if got := rec.Header().Get("Cache-Control"); got != "no-store" {
			t.Fatalf("Cache-Control = %q, want %q", got, "no-store")
		}
		assertCORSHeaders(t, rec.Header())

		var payload struct {
			Status  string `json:"status"`
			Runtime string `json:"runtime"`
		}
		if err := json.Unmarshal(rec.Body.Bytes(), &payload); err != nil {
			t.Fatalf("failed to decode JSON body %q: %v", rec.Body.String(), err)
		}
		if payload.Status != "ok" || payload.Runtime != "go" {
			t.Fatalf("payload = %+v, want {Status:ok Runtime:go}", payload)
		}
	})

	t.Run("HEAD /api/v1/_go_health suppresses body", func(t *testing.T) {
		req := httptest.NewRequest(http.MethodHead, "http://localhost:20128/api/v1/_go_health", nil)
		rec := httptest.NewRecorder()

		ServeV1(rec, req, []string{"_go_health"})

		if rec.Code != http.StatusOK {
			t.Fatalf("status = %d, want %d", rec.Code, http.StatusOK)
		}
		if got := rec.Header().Get("Content-Type"); got != "application/json" {
			t.Fatalf("Content-Type = %q, want %q", got, "application/json")
		}
		if got := rec.Header().Get("Cache-Control"); got != "no-store" {
			t.Fatalf("Cache-Control = %q, want %q", got, "no-store")
		}
		assertCORSHeaders(t, rec.Header())
		if rec.Body.Len() != 0 {
			t.Fatalf("HEAD body len = %d, want 0 (body: %q)", rec.Body.Len(), rec.Body.String())
		}
	})

	t.Run("OPTIONS /api/v1/_go_health", func(t *testing.T) {
		req := httptest.NewRequest(http.MethodOptions, "http://localhost:20128/api/v1/_go_health", nil)
		rec := httptest.NewRecorder()

		ServeV1(rec, req, []string{"_go_health"})

		if rec.Code != http.StatusNoContent {
			t.Fatalf("status = %d, want %d", rec.Code, http.StatusNoContent)
		}
		assertCORSHeaders(t, rec.Header())
		if rec.Body.Len() != 0 {
			t.Fatalf("OPTIONS body len = %d, want 0", rec.Body.Len())
		}
	})

	for _, method := range []string{http.MethodPost, http.MethodPut, http.MethodPatch, http.MethodDelete, http.MethodTrace} {
		t.Run(method+" /api/v1/_go_health returns 405", func(t *testing.T) {
			req := httptest.NewRequest(method, "http://localhost:20128/api/v1/_go_health", nil)
			rec := httptest.NewRecorder()

			ServeV1(rec, req, []string{"_go_health"})

			if rec.Code != http.StatusMethodNotAllowed {
				t.Fatalf("status = %d, want %d", rec.Code, http.StatusMethodNotAllowed)
			}
			if got := rec.Header().Get("Allow"); got != "GET, HEAD, OPTIONS" {
				t.Fatalf("Allow = %q, want %q", got, "GET, HEAD, OPTIONS")
			}
			if got := rec.Header().Get("Content-Type"); got != "application/json" {
				t.Fatalf("Content-Type = %q, want %q", got, "application/json")
			}
			assertCORSHeaders(t, rec.Header())
			assertMethodNotAllowedJSON(t, rec.Body.Bytes())
		})
	}
}

func TestServeV1NotFoundFallback(t *testing.T) {
	pathCases := []struct {
		name          string
		requestURL    string
		segments      []string
		canonicalPath string
	}{
		{
			name:          "single unknown segment",
			requestURL:    "http://localhost:20128/api/v1/does-not-exist",
			segments:      []string{"does-not-exist"},
			canonicalPath: "/api/v1/does-not-exist",
		},
		{
			name:          "multi-segment path",
			requestURL:    "http://localhost:20128/api/v1/foo/bar",
			segments:      []string{"/foo/", "", "//bar//"},
			canonicalPath: "/api/v1/foo/bar",
		},
		{
			name:          "empty segments",
			requestURL:    "http://localhost:20128/api/v1",
			segments:      nil,
			canonicalPath: "/api/v1",
		},
		{
			name:          "whitespace-padded _go_health does not match health route",
			requestURL:    "http://localhost:20128/api/v1/%20_go_health%20",
			segments:      []string{" _go_health "},
			canonicalPath: "/api/v1/ _go_health ",
		},
		{
			name:          "canonicalPath ignores base-path prefix in r.URL.Path",
			requestURL:    "http://localhost:20128/base-prefix/api/v1/does-not-exist",
			segments:      []string{"does-not-exist"},
			canonicalPath: "/api/v1/does-not-exist",
		},
	}

	methods := []string{
		http.MethodGet,
		http.MethodPost,
		http.MethodPut,
		http.MethodPatch,
		http.MethodDelete,
		http.MethodHead,
	}

	for _, pc := range pathCases {
		for _, method := range methods {
			t.Run(pc.name+" "+method, func(t *testing.T) {
				req := httptest.NewRequest(method, pc.requestURL, nil)
				rec := httptest.NewRecorder()

				ServeV1(rec, req, pc.segments)

				if rec.Code != http.StatusNotFound {
					t.Fatalf("status = %d, want %d", rec.Code, http.StatusNotFound)
				}
				if got := rec.Header().Get("Content-Type"); got != "application/json" {
					t.Fatalf("Content-Type = %q, want %q", got, "application/json")
				}
				assertCORSHeaders(t, rec.Header())

				if method == http.MethodHead {
					if rec.Body.Len() != 0 {
						t.Fatalf("HEAD body len = %d, want 0 (body: %q)", rec.Body.Len(), rec.Body.String())
					}
					return
				}

				var env apiErrorEnvelope
				if err := json.Unmarshal(rec.Body.Bytes(), &env); err != nil {
					t.Fatalf("failed to decode 404 JSON body %q: %v", rec.Body.String(), err)
				}
				if env.Error.Type != "not_found" {
					t.Fatalf("error.type = %q, want %q", env.Error.Type, "not_found")
				}
				if env.Error.Code != "unknown_route" {
					t.Fatalf("error.code = %q, want %q", env.Error.Code, "unknown_route")
				}
				if env.Error.Path != pc.canonicalPath {
					t.Fatalf("error.path = %q, want %q", env.Error.Path, pc.canonicalPath)
				}
				wantMsg := "Unknown API route: " + pc.canonicalPath
				if env.Error.Message != wantMsg {
					t.Fatalf("error.message = %q, want %q", env.Error.Message, wantMsg)
				}
			})
		}
	}
}

func TestServeV1UnmatchedOptionsAndUnknownMethods(t *testing.T) {
	t.Run("OPTIONS on unmatched path returns 204 with CORS headers", func(t *testing.T) {
		req := httptest.NewRequest(http.MethodOptions, "http://localhost:20128/api/v1/does-not-exist", nil)
		rec := httptest.NewRecorder()

		ServeV1(rec, req, []string{"does-not-exist"})

		if rec.Code != http.StatusNoContent {
			t.Fatalf("status = %d, want %d", rec.Code, http.StatusNoContent)
		}
		assertCORSHeaders(t, rec.Header())
		if rec.Body.Len() != 0 {
			t.Fatalf("OPTIONS body len = %d, want 0", rec.Body.Len())
		}
	})

	for _, method := range []string{http.MethodTrace, http.MethodConnect, "PROPFIND"} {
		t.Run(method+" on unmatched path returns 405", func(t *testing.T) {
			req := httptest.NewRequest(method, "http://localhost:20128/api/v1/does-not-exist", nil)
			rec := httptest.NewRecorder()

			ServeV1(rec, req, []string{"does-not-exist"})

			if rec.Code != http.StatusMethodNotAllowed {
				t.Fatalf("status = %d, want %d", rec.Code, http.StatusMethodNotAllowed)
			}
			wantAllow := "DELETE, GET, HEAD, OPTIONS, PATCH, POST, PUT"
			if got := rec.Header().Get("Allow"); got != wantAllow {
				t.Fatalf("Allow = %q, want %q", got, wantAllow)
			}
			if got := rec.Header().Get("Content-Type"); got != "application/json" {
				t.Fatalf("Content-Type = %q, want %q", got, "application/json")
			}
			assertCORSHeaders(t, rec.Header())
			assertMethodNotAllowedJSON(t, rec.Body.Bytes())
		})
	}
}

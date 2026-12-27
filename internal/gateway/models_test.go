package gateway

import (
	"context"
	"database/sql"
	"database/sql/driver"
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"net/url"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"sync/atomic"
	"testing"
	"time"

	"go.uber.org/goleak"
	sqliteDriver "modernc.org/sqlite"

	"omniroute/internal/store"
)

type modelsListResponse struct {
	Object  string           `json:"object"`
	Data    []map[string]any `json:"data"`
	HasMore *bool            `json:"has_more,omitempty"`
	LastID  string           `json:"last_id,omitempty"`
}

func seedModelsTestDB(t *testing.T, db *store.DB) {
	t.Helper()
	const ts = "2026-01-01T00:00:00Z"

	// Active connections: openai, api-airforce (alias: af), and custom node-custom.
	// Inactive connection: anthropic (must not appear in catalog).
	_, err := db.ExecContext(t.Context(), `
		INSERT INTO provider_connections (id, provider, auth_type, name, priority, is_active, api_key, created_at, updated_at) VALUES
		('conn-oai', 'openai', 'apikey', 'OpenAI', 1, 1, 'sk-oai', ?, ?),
		('conn-af', 'api-airforce', 'apikey', 'Airforce', 1, 1, 'sk-af', ?, ?),
		('conn-node', 'node-custom', 'apikey', 'CustomNode', 1, 1, 'sk-node', ?, ?),
		('conn-anth-inactive', 'anthropic', 'apikey', 'AnthInactive', 1, 0, 'sk-anth', ?, ?)
	`, ts, ts, ts, ts, ts, ts, ts, ts)
	if err != nil {
		t.Fatalf("seed provider_connections: %v", err)
	}

	_, err = db.ExecContext(t.Context(), `
		INSERT INTO provider_nodes (id, type, name, prefix, api_type, base_url, created_at, updated_at)
		VALUES ('node-custom', 'openai-compatible', 'Custom Node', 'my-node', 'chat', 'https://custom.invalid/v1', ?, ?)
	`, ts, ts)
	if err != nil {
		t.Fatalf("seed provider_nodes: %v", err)
	}

	insertTestCombo(t, db, "cmb-smart", "SmartCombo", map[string]any{
		"strategy": "priority",
		"enabled":  true,
		"models":   []any{"openai/gpt-4o"},
	})
	insertTestCombo(t, db, "cmb-disabled", "DisabledCombo", map[string]any{
		"strategy": "priority",
		"enabled":  false,
		"models":   []any{"openai/gpt-4o"},
	})
	insertTestCombo(t, db, "cmb-hidden", "HiddenCombo", map[string]any{
		"strategy": "priority",
		"enabled":  true,
		"isHidden": true,
		"models":   []any{"openai/gpt-4o"},
	})

	_, err = db.ExecContext(t.Context(), `
		INSERT INTO key_value (namespace, key, value) VALUES
		('customModels', 'node-custom', '[{"id":"node-model-1","name":"Node Model One","inputTokenLimit":256000,"supportsVision":true,"supportsThinking":true},{"id":"node-hidden","name":"Hidden Node Model","isHidden":true}]'),
		('customModels', 'openai', '[{"id":"custom-vision-x","name":"Custom Vision X","inputTokenLimit":512000,"supportsVision":true}]'),
		('modelAliases', 'fast-alias', '"openai/gpt-4o-mini"'),
		('modelCompatOverrides', 'api-airforce', '[{"id":"kimi-k2.7-code","isHidden":true}]')
	`)
	if err != nil {
		t.Fatalf("seed key_value: %v", err)
	}
}

func decodeModelsList(t *testing.T, body []byte) modelsListResponse {
	t.Helper()
	var out modelsListResponse
	if err := json.Unmarshal(body, &out); err != nil {
		t.Fatalf("decode models list: %v (body: %s)", err, string(body))
	}
	return out
}

func indexModelsByID(rows []map[string]any) map[string]map[string]any {
	out := make(map[string]map[string]any, len(rows))
	for _, row := range rows {
		if id, ok := row["id"].(string); ok && id != "" {
			out[id] = row
		}
	}
	return out
}

func TestModels_CatalogConnectionsNodesCombosSettings(t *testing.T) {
	defer goleak.VerifyNone(t)

	db, _ := openGatewayTestDB(t)
	defer db.Close()
	seedModelsTestDB(t, db)

	gw := NewGateway(GatewayDeps{
		DB:                   db,
		Store:                store.NewGatewayStore(db),
		DisableFallbackProxy: true,
		OwnsRateLimiter:      true,
	})
	defer gw.Close()
	router := NewRouter(gw)

	req := httptest.NewRequest(http.MethodGet, "/api/v1/models", nil)
	rec := httptest.NewRecorder()
	router.ServeHTTP(rec, req)

	if rec.Code != http.StatusOK {
		t.Fatalf("GET /api/v1/models status = %d, want 200 (body: %s)", rec.Code, rec.Body.String())
	}
	if ct := rec.Header().Get("Content-Type"); ct != "application/json" {
		t.Errorf("Content-Type = %q, want application/json", ct)
	}

	resp := decodeModelsList(t, rec.Body.Bytes())
	if resp.Object != "list" {
		t.Fatalf("object = %q, want list", resp.Object)
	}
	byID := indexModelsByID(resp.Data)

	// Combos: SmartCombo present, DisabledCombo & HiddenCombo absent.
	if row, ok := byID["SmartCombo"]; !ok || row["owned_by"] != "combo" {
		t.Errorf("expected SmartCombo with owned_by=combo, got %+v", row)
	}
	if _, ok := byID["DisabledCombo"]; ok {
		t.Errorf("DisabledCombo must not be listed")
	}
	if _, ok := byID["HiddenCombo"]; ok {
		t.Errorf("HiddenCombo must not be listed")
	}

	// Custom provider_node + customModels + modelAliases
	if row, ok := byID["my-node/node-model-1"]; !ok || row["owned_by"] != "my-node" {
		t.Errorf("expected my-node/node-model-1, got %+v", row)
	}
	if _, ok := byID["my-node/node-hidden"]; ok {
		t.Errorf("my-node/node-hidden must not be listed")
	}
	if _, ok := byID["openai/custom-vision-x"]; !ok {
		t.Errorf("expected openai/custom-vision-x in catalog")
	}
	if row, ok := byID["fast-alias"]; !ok || row["owned_by"] != "alias" || row["root"] != "openai/gpt-4o-mini" {
		t.Errorf("expected fast-alias -> openai/gpt-4o-mini, got %+v", row)
	}

	// Embedded catalog for active connection (openai) vs inactive (anthropic) vs hidden model
	if _, ok := byID["openai/gpt-6.2-sol"]; !ok {
		t.Errorf("expected embedded catalog model openai/gpt-6.2-sol")
	}
	if _, ok := byID["anthropic/claude-fable-5-2"]; ok {
		t.Errorf("inactive anthropic connection must not expose anthropic/claude-fable-5-2")
	}
	if _, ok := byID["af/kimi-k2.7-code"]; ok {
		t.Errorf("hidden model af/kimi-k2.7-code must be excluded")
	}
	if _, ok := byID["api-airforce/kimi-k2.7-code"]; ok {
		t.Errorf("hidden model api-airforce/kimi-k2.7-code must be excluded")
	}
	// Dual prefix for non-hidden api-airforce model
	if _, ok := byID["af/mistral-large-4"]; !ok {
		t.Errorf("expected alias model af/mistral-large-4")
	}
	if _, ok := byID["api-airforce/mistral-large-4"]; !ok {
		t.Errorf("expected canonical model api-airforce/mistral-large-4")
	}
}

func TestModels_DiscoveryFiltersPrefixAndPagination(t *testing.T) {
	defer goleak.VerifyNone(t)

	db, _ := openGatewayTestDB(t)
	defer db.Close()
	seedModelsTestDB(t, db)

	gw := NewGateway(GatewayDeps{
		DB:                   db,
		Store:                store.NewGatewayStore(db),
		DisableFallbackProxy: true,
		OwnsRateLimiter:      true,
	})
	defer gw.Close()
	router := NewRouter(gw)

	get := func(path string) *httptest.ResponseRecorder {
		req := httptest.NewRequest(http.MethodGet, path, nil)
		rec := httptest.NewRecorder()
		router.ServeHTTP(rec, req)
		return rec
	}

	t.Run("prefix=alias vs canonical vs dual", func(t *testing.T) {
		recAlias := get("/api/v1/models?prefix=alias&q=mistral-large-4")
		if recAlias.Code != http.StatusOK {
			t.Fatalf("prefix=alias status=%d", recAlias.Code)
		}
		byAlias := indexModelsByID(decodeModelsList(t, recAlias.Body.Bytes()).Data)
		if _, ok := byAlias["af/mistral-large-4"]; !ok {
			t.Errorf("prefix=alias missing af/mistral-large-4")
		}
		if _, ok := byAlias["api-airforce/mistral-large-4"]; ok {
			t.Errorf("prefix=alias must not include canonical api-airforce/mistral-large-4")
		}

		recCanon := get("/api/v1/models?prefix=canonical&q=mistral-large-4")
		if recCanon.Code != http.StatusOK {
			t.Fatalf("prefix=canonical status=%d", recCanon.Code)
		}
		byCanon := indexModelsByID(decodeModelsList(t, recCanon.Body.Bytes()).Data)
		if _, ok := byCanon["api-airforce/mistral-large-4"]; !ok {
			t.Errorf("prefix=canonical missing api-airforce/mistral-large-4")
		}
		if _, ok := byCanon["af/mistral-large-4"]; ok {
			t.Errorf("prefix=canonical must not include alias af/mistral-large-4")
		}

		recDual := get("/api/v1/models?prefix=dual&q=mistral-large-4")
		byDual := indexModelsByID(decodeModelsList(t, recDual.Body.Bytes()).Data)
		if len(byDual) != 2 {
			t.Errorf("prefix=dual expected 2 rows (af + api-airforce), got %d", len(byDual))
		}
	})

	t.Run("capability, min_context, kind, and q filters", func(t *testing.T) {
		recCap := get("/api/v1/models?capability=vision,thinking&q=node-model-1")
		if recCap.Code != http.StatusOK {
			t.Fatalf("capability filter status=%d body=%s", recCap.Code, recCap.Body.String())
		}
		capRows := decodeModelsList(t, recCap.Body.Bytes()).Data
		if len(capRows) != 1 || capRows[0]["id"] != "my-node/node-model-1" {
			t.Fatalf("capability=vision,thinking unexpected rows: %+v", capRows)
		}

		recCtx := get("/api/v1/models?min_context=1000000&q=gpt-6.2-sol")
		if recCtx.Code != http.StatusOK {
			t.Fatalf("min_context status=%d", recCtx.Code)
		}
		ctxRows := decodeModelsList(t, recCtx.Body.Bytes()).Data
		if len(ctxRows) == 0 || ctxRows[0]["id"] != "openai/gpt-6.2-sol" {
			t.Fatalf("min_context=1000000 unexpected rows: %+v", ctxRows)
		}

		recCtxTooHigh := get("/api/v1/models?min_context=2000000&q=gpt-6.2-sol")
		if len(decodeModelsList(t, recCtxTooHigh.Body.Bytes()).Data) != 0 {
			t.Fatalf("min_context=2000000 expected 0 rows")
		}

		recKindChat := get("/api/v1/models?kind=chat&q=node-model-1")
		if len(decodeModelsList(t, recKindChat.Body.Bytes()).Data) != 1 {
			t.Fatalf("kind=chat expected 1 matching row")
		}

		recKindEmb := get("/api/v1/models?kind=embedding&q=node-model-1")
		if recKindEmb.Code != http.StatusNotImplemented {
			t.Fatalf("kind=embedding status = %d, want 501 (delegated when fallback proxy disabled)", recKindEmb.Code)
		}
	})

	t.Run("invalid discovery filters return 400", func(t *testing.T) {
		for _, badPath := range []string{
			"/api/v1/models?capability=telepathy",
			"/api/v1/models?min_context=-5",
			"/api/v1/models?kind=unknown_kind",
			"/api/v1/models?q=",
		} {
			rec := get(badPath)
			if rec.Code != http.StatusBadRequest {
				t.Errorf("GET %s status = %d, want 400 (body: %s)", badPath, rec.Code, rec.Body.String())
			}
		}
	})

	t.Run("limit and after pagination", func(t *testing.T) {
		rec1 := get("/api/v1/models?limit=3")
		if rec1.Code != http.StatusOK {
			t.Fatalf("page 1 status=%d", rec1.Code)
		}
		p1 := decodeModelsList(t, rec1.Body.Bytes())
		if len(p1.Data) != 3 || p1.HasMore == nil || !*p1.HasMore || p1.LastID == "" {
			t.Fatalf("page 1 unexpected: len=%d hasMore=%v lastID=%q", len(p1.Data), p1.HasMore, p1.LastID)
		}

		rec2 := get("/api/v1/models?limit=3&after=" + p1.LastID)
		if rec2.Code != http.StatusOK {
			t.Fatalf("page 2 status=%d", rec2.Code)
		}
		p2 := decodeModelsList(t, rec2.Body.Bytes())
		if len(p2.Data) != 3 {
			t.Fatalf("page 2 len=%d, want 3", len(p2.Data))
		}
		p1IDs := indexModelsByID(p1.Data)
		for _, row := range p2.Data {
			id, _ := row["id"].(string)
			if _, overlap := p1IDs[id]; overlap {
				t.Fatalf("page 2 overlapped with page 1 on model %q", id)
			}
		}
	})
}

func TestModels_HeadOptionsAndCodexDelegation(t *testing.T) {
	defer goleak.VerifyNone(t)

	const fallbackSecret = "models-codex-secret"
	t.Setenv("OMNIROUTE_V1_FALLBACK_SECRET", fallbackSecret)

	var seenPath, seenQuery, seenGoFB, seenSecret string
	fbServer := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		seenPath = r.URL.Path
		seenQuery = r.URL.RawQuery
		seenGoFB = r.Header.Get(headerGoFallback)
		seenSecret = r.Header.Get(headerV1FallbackSecret)
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_, _ = io.WriteString(w, `{"object":"list","data":[{"id":"codex/gpt-5.3-codex"}]}`)
	}))
	defer fbServer.Close()
	fbProxy := NewFallbackProxyWithBaseURL(fbServer.URL)
	defer fbProxy.client.CloseIdleConnections()

	db, _ := openGatewayTestDB(t)
	defer db.Close()
	gw := NewGateway(GatewayDeps{
		DB:              db,
		Store:           store.NewGatewayStore(db),
		FallbackProxy:   fbProxy,
		OwnsRateLimiter: true,
	})
	defer gw.Close()
	router := NewRouter(gw)

	// 1. HEAD /api/v1/models
	reqHead := httptest.NewRequest(http.MethodHead, "/api/v1/models", nil)
	recHead := httptest.NewRecorder()
	router.ServeHTTP(recHead, reqHead)
	if recHead.Code != http.StatusOK {
		t.Fatalf("HEAD /api/v1/models status = %d, want 200", recHead.Code)
	}
	if recHead.Header().Get("Content-Type") != "application/json" {
		t.Errorf("HEAD Content-Type = %q, want application/json", recHead.Header().Get("Content-Type"))
	}
	if recHead.Body.Len() != 0 {
		t.Errorf("HEAD body len = %d, want 0", recHead.Body.Len())
	}
	assertCORSHeaders(t, recHead.Header())

	// 2. OPTIONS /api/v1/models
	reqOpt := httptest.NewRequest(http.MethodOptions, "/api/v1/models", nil)
	recOpt := httptest.NewRecorder()
	router.ServeHTTP(recOpt, reqOpt)
	if recOpt.Code != http.StatusNoContent {
		t.Fatalf("OPTIONS /api/v1/models status = %d, want 204", recOpt.Code)
	}
	if recOpt.Body.Len() != 0 {
		t.Errorf("OPTIONS body len = %d, want 0", recOpt.Body.Len())
	}
	assertCORSHeaders(t, recOpt.Header())

	// 3. GET /api/v1/models?catalog=codex -> delegates to FallbackProxy
	reqCodex := httptest.NewRequest(http.MethodGet, "/api/v1/models?catalog=codex", nil)
	recCodex := httptest.NewRecorder()
	router.ServeHTTP(recCodex, reqCodex)
	if recCodex.Code != http.StatusOK || !strings.Contains(recCodex.Body.String(), "codex/gpt-5.3-codex") {
		t.Fatalf("catalog=codex failed: code=%d body=%s", recCodex.Code, recCodex.Body.String())
	}
	if seenPath != "/api/internal/v1-fallback/models" || seenQuery != "catalog=codex" ||
		seenGoFB != "1" || seenSecret != fallbackSecret {
		t.Fatalf("unexpected codex fallback request: path=%q query=%q goFB=%q secret=%q",
			seenPath, seenQuery, seenGoFB, seenSecret)
	}
}

func TestFallbackProxy_StripsProxyHopAndEncodingHeaders(t *testing.T) {
	defer goleak.VerifyNone(t)

	const fallbackSecret = "fallback-sanitize-secret"
	t.Setenv("OMNIROUTE_V1_FALLBACK_SECRET", fallbackSecret)

	var seen http.Header
	fbServer := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		seen = r.Header.Clone()
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_, _ = io.WriteString(w, `{"ok":true}`)
	}))
	defer fbServer.Close()

	fp := NewFallbackProxyWithBaseURL(fbServer.URL)
	defer fp.client.CloseIdleConnections()

	req := httptest.NewRequest(http.MethodGet, "/api/v1/models?catalog=codex", nil)
	req.Header.Set("X-Forwarded-For", "127.0.0.1")
	req.Header.Set("X-Forwarded-Host", "127.0.0.1:20128")
	req.Header.Set("X-Forwarded-Proto", "http")
	req.Header.Set("X-Real-IP", "127.0.0.1")
	req.Header.Set("Forwarded", "for=127.0.0.1")
	req.Header.Set("Via", "1.1 proxy")
	req.Header.Set("X-OmniRoute-Peer-IP", "forged")
	req.Header.Set("X-OmniRoute-Via-Proxy", "forged")
	req.Header.Set("X-OmniRoute-Client-IP", "forged")
	req.Header.Set("Accept-Encoding", "gzip, deflate, br")
	req.Header.Set("Authorization", "Bearer sk-test-key")

	rec := httptest.NewRecorder()
	fp.ProxyRequest(rec, req, "models", nil, "corr-123")
	if rec.Code != http.StatusOK {
		t.Fatalf("status = %d, want 200", rec.Code)
	}

	for _, forbidden := range []string{
		"X-Forwarded-For",
		"X-Forwarded-Host",
		"X-Forwarded-Proto",
		"X-Real-IP",
		"Forwarded",
		"Via",
		"X-OmniRoute-Peer-IP",
		"X-OmniRoute-Via-Proxy",
		"X-OmniRoute-Client-IP",
	} {
		if got := seen.Get(forbidden); got != "" {
			t.Errorf("expected header %s to be stripped on internal fallback hop, got %q", forbidden, got)
		}
	}
	if got := seen.Get("Accept-Encoding"); got != "identity" {
		t.Errorf("Accept-Encoding = %q, want identity", got)
	}
	if got := seen.Get("Authorization"); got != "Bearer sk-test-key" {
		t.Errorf("Authorization = %q, want Bearer sk-test-key", got)
	}
	if got := seen.Get(headerV1FallbackSecret); got != fallbackSecret {
		t.Errorf("%s = %q, want %q", headerV1FallbackSecret, got, fallbackSecret)
	}
}

type countingSQLiteConnector struct {
	dsn         string
	base        *sqliteDriver.Driver
	queryCount  *atomic.Int64
	queryGate   func(query string)
}

func (c *countingSQLiteConnector) Connect(ctx context.Context) (driver.Conn, error) {
	conn, err := c.base.Open(c.dsn)
	if err != nil {
		return nil, err
	}
	return &countingSQLiteConn{
		Conn:       conn,
		queryCount: c.queryCount,
		queryGate:  c.queryGate,
	}, nil
}

func (c *countingSQLiteConnector) Driver() driver.Driver {
	return c.base
}

type countingSQLiteConn struct {
	driver.Conn
	queryCount *atomic.Int64
	queryGate  func(query string)
}

func (c *countingSQLiteConn) QueryContext(ctx context.Context, query string, args []driver.NamedValue) (driver.Rows, error) {
	c.queryCount.Add(1)
	if c.queryGate != nil {
		c.queryGate(query)
	}
	if qc, ok := c.Conn.(driver.QueryerContext); ok {
		return qc.QueryContext(ctx, query, args)
	}
	return nil, driver.ErrSkip
}

func (c *countingSQLiteConn) ExecContext(ctx context.Context, query string, args []driver.NamedValue) (driver.Result, error) {
	if ec, ok := c.Conn.(driver.ExecerContext); ok {
		return ec.ExecContext(ctx, query, args)
	}
	return nil, driver.ErrSkip
}

func (c *countingSQLiteConn) Ping(ctx context.Context) error {
	if p, ok := c.Conn.(driver.Pinger); ok {
		return p.Ping(ctx)
	}
	return nil
}

func (c *countingSQLiteConn) PrepareContext(ctx context.Context, query string) (driver.Stmt, error) {
	if pc, ok := c.Conn.(driver.ConnPrepareContext); ok {
		stmt, err := pc.PrepareContext(ctx, query)
		if err != nil {
			return nil, err
		}
		return &countingSQLiteStmt{Stmt: stmt, query: query, queryCount: c.queryCount, queryGate: c.queryGate}, nil
	}
	stmt, err := c.Conn.Prepare(query)
	if err != nil {
		return nil, err
	}
	return &countingSQLiteStmt{Stmt: stmt, query: query, queryCount: c.queryCount, queryGate: c.queryGate}, nil
}

type countingSQLiteStmt struct {
	driver.Stmt
	query      string
	queryCount *atomic.Int64
	queryGate  func(query string)
}

func (s *countingSQLiteStmt) QueryContext(ctx context.Context, args []driver.NamedValue) (driver.Rows, error) {
	s.queryCount.Add(1)
	if s.queryGate != nil {
		s.queryGate(s.query)
	}
	if qc, ok := s.Stmt.(driver.StmtQueryContext); ok {
		return qc.QueryContext(ctx, args)
	}
	return nil, driver.ErrSkip
}

func openCountingGatewayDB(t *testing.T, queryCount *atomic.Int64, queryGate func(string)) *store.DB {
	t.Helper()

	dir := t.TempDir()
	dbPath := filepath.Join(dir, "storage.sqlite")
	schemaPath := filepath.Join("..", "store", "testdata", "sqlite_schema_snapshot.sql")
	schemaBytes, err := os.ReadFile(schemaPath)
	if err != nil {
		t.Fatalf("read schema snapshot %q: %v", schemaPath, err)
	}
	baseSchema, _, found := strings.Cut(string(schemaBytes), "-- 3. Schema Column Healers")
	if !found {
		t.Fatalf("schema snapshot %q missing section 3 marker", schemaPath)
	}

	rawDB, err := store.OpenGatewayDB(dbPath)
	if err != nil {
		t.Fatalf("OpenGatewayDB: %v", err)
	}
	if _, err := rawDB.ExecContext(t.Context(), baseSchema); err != nil {
		_ = rawDB.Close()
		t.Fatalf("apply schema snapshot: %v", err)
	}
	seedModelsTestDB(t, rawDB)
	if err := rawDB.Close(); err != nil {
		t.Fatalf("close seed db: %v", err)
	}

	countedSQL := sql.OpenDB(&countingSQLiteConnector{
		dsn:        dbPath,
		base:       &sqliteDriver.Driver{},
		queryCount: queryCount,
		queryGate:  queryGate,
	})
	countedSQL.SetMaxOpenConns(8)
	countedSQL.SetMaxIdleConns(8)
	counted := &store.DB{DB: countedSQL}
	t.Cleanup(func() { _ = counted.Close() })
	return counted
}

func TestModels_CacheHitSingleflight(t *testing.T) {
	defer goleak.VerifyNone(t)

	// Single counting DB with a gate on FROM combos so all concurrent callers
	// genuinely arrive while the first build is in flight and coalesce via singleflight.
	var combosQueries atomic.Int64
	var firstQueryEntered atomic.Bool
	release := make(chan struct{})
	var closeOnce sync.Once

	db := openCountingGatewayDB(t, &combosQueries, func(query string) {
		if !strings.Contains(query, "FROM combos") {
			combosQueries.Add(-1)
			return
		}
		if firstQueryEntered.CompareAndSwap(false, true) {
			<-release
		}
	})
	defer db.Close()

	gw := NewGateway(GatewayDeps{
		DB:                   db,
		Store:                store.NewGatewayStore(db),
		DisableFallbackProxy: true,
		OwnsRateLimiter:      true,
	})
	defer gw.Close()
	gw.SetModelsCacheTTL(5 * time.Second)
	router := NewRouter(gw)

	const callers = 12
	var wg sync.WaitGroup
	codes := make([]int, callers)
	for i := range callers {
		wg.Add(1)
		go func(idx int) {
			defer wg.Done()
			req := httptest.NewRequest(http.MethodGet, "/api/v1/models", nil)
			rec := httptest.NewRecorder()
			router.ServeHTTP(rec, req)
			codes[idx] = rec.Code
		}(i)
	}

	deadline := time.Now().Add(2 * time.Second)
	for !firstQueryEntered.Load() && time.Now().Before(deadline) {
		time.Sleep(time.Millisecond)
	}
	if !firstQueryEntered.Load() {
		closeOnce.Do(func() { close(release) })
		t.Fatal("timed out waiting for first SQLite catalog query")
	}
	time.Sleep(25 * time.Millisecond)
	closeOnce.Do(func() { close(release) })
	wg.Wait()

	for i, code := range codes {
		if code != http.StatusOK {
			t.Fatalf("caller %d status = %d, want 200", i, code)
		}
	}

	// Sequential warm hit must also reuse the cached catalog entry.
	recWarm := httptest.NewRecorder()
	router.ServeHTTP(recWarm, httptest.NewRequest(http.MethodGet, "/api/v1/models", nil))
	if recWarm.Code != http.StatusOK {
		t.Fatalf("warm hit status = %d, want 200", recWarm.Code)
	}
	if got := combosQueries.Load(); got != 1 {
		t.Fatalf("FROM combos executed %d times across %d concurrent + 1 warm hit, want 1", got, callers)
	}

	// Cache-Control: no-cache must bypass and issue one more FROM combos query.
	reqBypass := httptest.NewRequest(http.MethodGet, "/api/v1/models", nil)
	reqBypass.Header.Set("Cache-Control", "no-cache")
	recBypass := httptest.NewRecorder()
	router.ServeHTTP(recBypass, reqBypass)
	if recBypass.Code != http.StatusOK {
		t.Fatalf("bypass status = %d, want 200", recBypass.Code)
	}
	if got := combosQueries.Load(); got != 2 {
		t.Fatalf("FROM combos executed %d times after no-cache bypass, want 2", got)
	}
}

func TestModels_CacheTTLExpirationAndNoCacheBypass(t *testing.T) {
	defer goleak.VerifyNone(t)

	db, _ := openGatewayTestDB(t)
	defer db.Close()
	seedModelsTestDB(t, db)

	gw := NewGateway(GatewayDeps{
		DB:                   db,
		Store:                store.NewGatewayStore(db),
		DisableFallbackProxy: true,
		OwnsRateLimiter:      true,
	})
	defer gw.Close()
	gw.SetModelsCacheTTL(300 * time.Millisecond)
	router := NewRouter(gw)

	get := func(noCache bool) map[string]map[string]any {
		req := httptest.NewRequest(http.MethodGet, "/api/v1/models", nil)
		if noCache {
			req.Header.Set("Cache-Control", "no-cache")
		}
		rec := httptest.NewRecorder()
		router.ServeHTTP(rec, req)
		if rec.Code != http.StatusOK {
			t.Fatalf("GET /api/v1/models status = %d, want 200", rec.Code)
		}
		return indexModelsByID(decodeModelsList(t, rec.Body.Bytes()).Data)
	}

	// Prime cache before adding DynamicCombo.
	if _, ok := get(false)["DynamicCombo"]; ok {
		t.Fatal("DynamicCombo should not exist yet")
	}

	insertTestCombo(t, db, "cmb-dynamic", "DynamicCombo", map[string]any{
		"strategy": "priority",
		"enabled":  true,
		"models":   []any{"openai/gpt-4o"},
	})

	// Still cached within TTL.
	if _, ok := get(false)["DynamicCombo"]; ok {
		t.Fatal("expected cached response to omit DynamicCombo before TTL expires")
	}

	// Cache-Control: no-cache bypasses the cache immediately.
	if _, ok := get(true)["DynamicCombo"]; !ok {
		t.Fatal("expected Cache-Control: no-cache to bypass cache and include DynamicCombo")
	}

	// Prime fresh TTL window so TTL expiration reload is tested cleanly.
	gw.modelsCache.Store(nil)
	if _, ok := get(false)["DynamicCombo"]; !ok {
		t.Fatal("expected fresh cache load to include DynamicCombo")
	}
	insertTestCombo(t, db, "cmb-ttl", "TTLExpiredCombo", map[string]any{
		"strategy": "priority",
		"enabled":  true,
		"models":   []any{"openai/gpt-4o"},
	})
	if _, ok := get(false)["TTLExpiredCombo"]; ok {
		t.Fatal("expected cached response to omit TTLExpiredCombo before TTL expires")
	}
	time.Sleep(350 * time.Millisecond)
	if _, ok := get(false)["TTLExpiredCombo"]; !ok {
		t.Fatal("expected TTL expiration to reload catalog and include TTLExpiredCombo")
	}
}

func TestModels_CacheQueryParamKeyIsolation(t *testing.T) {
	defer goleak.VerifyNone(t)

	db, _ := openGatewayTestDB(t)
	defer db.Close()
	seedModelsTestDB(t, db)

	gw := NewGateway(GatewayDeps{
		DB:                   db,
		Store:                store.NewGatewayStore(db),
		DisableFallbackProxy: true,
		OwnsRateLimiter:      true,
	})
	defer gw.Close()
	gw.SetModelsCacheTTL(5 * time.Second)
	router := NewRouter(gw)

	// Verify buildCacheKey distinguishes all 5 key dimensions independently.
	cases := []string{
		"/api/v1/models",
		"/api/v1/models?prefix=alias",
		"/api/v1/models?prefix=canonical",
		"/api/v1/models?capability=vision",
		"/api/v1/models?min_context=1000000",
		"/api/v1/models?kind=chat",
		"/api/v1/models?q=mistral-large-4",
	}
	seenKeys := make(map[string]string, len(cases))
	for _, rawPath := range cases {
		req := httptest.NewRequest(http.MethodGet, rawPath, nil)
		key := buildCacheKey(req.URL.Query())
		if prev, dup := seenKeys[key]; dup {
			t.Fatalf("cache key collision between %q and %q: %q", prev, rawPath, key)
		}
		seenKeys[key] = rawPath
	}

	// End-to-end isolation across prefix, capability, min_context, kind, q on the live router.
	get := func(rawPath string) map[string]map[string]any {
		req := httptest.NewRequest(http.MethodGet, rawPath, nil)
		rec := httptest.NewRecorder()
		router.ServeHTTP(rec, req)
		if rec.Code != http.StatusOK {
			t.Fatalf("GET %s status = %d, want 200", rawPath, rec.Code)
		}
		return indexModelsByID(decodeModelsList(t, rec.Body.Bytes()).Data)
	}

	aliasRows := get("/api/v1/models?prefix=alias")
	if _, ok := aliasRows["af/mistral-large-4"]; !ok {
		t.Error("prefix=alias missing af/mistral-large-4")
	}
	if _, ok := aliasRows["api-airforce/mistral-large-4"]; ok {
		t.Error("prefix=alias leaked canonical api-airforce/mistral-large-4")
	}

	canonRows := get("/api/v1/models?prefix=canonical")
	if _, ok := canonRows["api-airforce/mistral-large-4"]; !ok {
		t.Error("prefix=canonical missing api-airforce/mistral-large-4")
	}
	if _, ok := canonRows["af/mistral-large-4"]; ok {
		t.Error("prefix=canonical leaked alias af/mistral-large-4")
	}

	capRows := get("/api/v1/models?capability=vision,thinking")
	if len(capRows) == 0 {
		t.Error("capability=vision,thinking returned empty set")
	}
	if _, ok := capRows["my-node/node-model-1"]; !ok {
		t.Error("capability=vision,thinking missing my-node/node-model-1")
	}

	ctxRows := get("/api/v1/models?min_context=1000000")
	if _, ok := ctxRows["openai/gpt-6.2-sol"]; !ok {
		t.Error("min_context=1000000 missing openai/gpt-6.2-sol")
	}
	if _, ok := ctxRows["my-node/node-model-1"]; ok {
		t.Error("min_context=1000000 leaked 256k model my-node/node-model-1")
	}

	embReq := httptest.NewRequest(http.MethodGet, "/api/v1/models?kind=embedding", nil)
	embRec := httptest.NewRecorder()
	router.ServeHTTP(embRec, embReq)
	if embRec.Code != http.StatusNotImplemented {
		t.Errorf("kind=embedding status = %d, want 501 (delegated to TS fallback)", embRec.Code)
	}

	qRows := get("/api/v1/models?q=mistral-large-4")
	if _, ok := qRows["af/mistral-large-4"]; !ok {
		t.Error("q=mistral-large-4 missing af/mistral-large-4")
	}
	if _, ok := qRows["SmartCombo"]; ok {
		t.Error("q=mistral-large-4 leaked SmartCombo")
	}
}

func TestModels_APIKeyCacheIsolationAndSecurityParity(t *testing.T) {
	defer goleak.VerifyNone(t)

	db, _ := openGatewayTestDB(t)
	defer db.Close()
	seedModelsTestDB(t, db)
	insertTestCombo(t, db, "cmb-only", "OnlyCombo", map[string]any{
		"strategy": "priority",
		"enabled":  true,
		"models":   []any{"openai/gpt-4o"},
	})

	gwStore := store.NewGatewayStore(db)
	gw := NewGateway(GatewayDeps{
		DB:                   db,
		Store:                gwStore,
		DisableFallbackProxy: true,
		OwnsRateLimiter:      true,
	})
	defer gw.Close()
	gw.SetModelsCacheTTL(5 * time.Second)
	router := NewRouter(gw)

	// 1. Warm cache with unrestricted request, then verify restricted key does NOT get unrestricted rows.
	unrestrictedReq := httptest.NewRequest(http.MethodGet, "/api/v1/models", nil)
	unrestrictedRec := httptest.NewRecorder()
	router.ServeHTTP(unrestrictedRec, unrestrictedReq)
	if unrestrictedRec.Code != http.StatusOK {
		t.Fatalf("unrestricted status = %d", unrestrictedRec.Code)
	}
	if unrestrictedRec.Header().Get(HeaderVersion) == "" {
		t.Fatalf("expected %s header on /api/v1/models", HeaderVersion)
	}

	restrictedCtx := &AuthContext{
		Authenticated: true,
		APIKey: &store.GatewayAPIKey{
			ID:              "ak-restricted",
			ModelAccessMode: "restricted",
			AllowedModels:   []string{"SmartCombo"},
			AllowedCombos:   []string{"SmartCombo"},
		},
	}
	restrictedRows, err := gw.getOrBuildModelsCatalog(t.Context(), restrictedCtx, &store.GatewaySettings{}, url.Values{}, false)
	if err != nil {
		t.Fatalf("restricted getOrBuildModelsCatalog: %v", err)
	}
	if len(restrictedRows) != 1 || restrictedRows[0]["id"] != "SmartCombo" {
		t.Fatalf("cache leaked unrestricted rows to restricted key: %+v", restrictedRows)
	}

	// 2. exposeCombosOnly keeps only combo rows.
	combosOnlyRows, err := gw.getOrBuildModelsCatalog(t.Context(), nil, &store.GatewaySettings{ExposeCombosOnly: true}, url.Values{}, true)
	if err != nil {
		t.Fatalf("combosOnly build: %v", err)
	}
	for _, row := range combosOnlyRows {
		if row["owned_by"] != "combo" {
			t.Fatalf("exposeCombosOnly leaked non-combo row: %+v", row)
		}
	}

	// 3. UTF-8 rune count limit allows 200 multi-byte runes and rejects 201.
	q200 := url.Values{"q": {strings.Repeat("é", 200)}}
	if _, _, errMsg := parseModelsDiscoveryFilters(q200); errMsg != "" {
		t.Fatalf("200 UTF-8 runes should be valid, got error: %s", errMsg)
	}
	q201 := url.Values{"q": {strings.Repeat("é", 201)}}
	if _, _, errMsg := parseModelsDiscoveryFilters(q201); errMsg == "" {
		t.Fatal("201 UTF-8 runes must be rejected")
	}

	// 4. Failed store read must return error and NOT overwrite cache.
	closedDB, _ := openGatewayTestDB(t)
	_ = closedDB.Close()
	gwFail := NewGateway(GatewayDeps{
		DB:                   closedDB,
		Store:                store.NewGatewayStore(closedDB),
		DisableFallbackProxy: true,
		OwnsRateLimiter:      true,
	})
	defer gwFail.Close()
	if _, err := gwFail.getOrBuildModelsCatalog(t.Context(), nil, nil, url.Values{}, false); err == nil {
		t.Fatal("expected error when store read fails")
	}
	if gwFail.modelsCache.Load() != nil {
		t.Fatal("failed store read must not populate modelsCache")
	}

	// 5. Codex header client detection delegates instead of returning bare OpenAI list.
	codexReq := httptest.NewRequest(http.MethodGet, "/api/v1/models?client_version=0.137.0", nil)
	codexReq.Header.Set("Originator", "codex_cli_rs")
	codexRec := httptest.NewRecorder()
	router.ServeHTTP(codexRec, codexReq)
	if codexRec.Code == http.StatusOK {
		t.Fatalf("expected Codex header request to delegate (fallback disabled), got 200: %s", codexRec.Body.String())
	}
}

func TestModels_BuiltinAutoCatalogIDs(t *testing.T) {
	defer goleak.VerifyNone(t)

	db, _ := openGatewayTestDB(t)
	defer db.Close()

	gw := NewGateway(GatewayDeps{
		DB:                   db,
		Store:                store.NewGatewayStore(db),
		DisableFallbackProxy: true,
		OwnsRateLimiter:      true,
	})
	gw.SetModelsCacheDisabled(true)
	defer gw.Close()
	router := NewRouter(gw)

	getRows := func() map[string]map[string]any {
		t.Helper()
		rec := httptest.NewRecorder()
		req := httptest.NewRequest(http.MethodGet, "/api/v1/models", nil)
		router.ServeHTTP(rec, req)
		if rec.Code != http.StatusOK {
			t.Fatalf("GET /v1/models status = %d, body = %s", rec.Code, rec.Body.String())
		}
		return indexModelsByID(decodeModelsList(t, rec.Body.Bytes()).Data)
	}

	// Fresh DB advertises built-in auto/* IDs with owned_by=combo.
	rows := getRows()
	for _, want := range []string{"auto", "auto/coding", "auto/fast"} {
		row, ok := rows[want]
		if !ok {
			t.Fatalf("expected built-in auto ID %q on fresh DB", want)
		}
		if row["owned_by"] != "combo" {
			t.Fatalf("%q owned_by = %v, want combo", want, row["owned_by"])
		}
	}

	// hideAutoCombos=true removes auto/* IDs.
	if _, err := db.ExecContext(t.Context(), `INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('settings', 'hideAutoCombos', 'true')`); err != nil {
		t.Fatal(err)
	}
	if _, ok := getRows()["auto"]; ok {
		t.Fatal("expected hideAutoCombos=true to suppress auto")
	}

	// Reset hideAutoCombos, set autoRoutingEnabled=false -> suppresses auto/*.
	if _, err := db.ExecContext(t.Context(), `DELETE FROM key_value WHERE namespace = 'settings' AND key = 'hideAutoCombos'`); err != nil {
		t.Fatal(err)
	}
	if _, err := db.ExecContext(t.Context(), `INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('settings', 'autoRoutingEnabled', 'false')`); err != nil {
		t.Fatal(err)
	}
	if _, ok := getRows()["auto/coding"]; ok {
		t.Fatal("expected autoRoutingEnabled=false to suppress auto/coding")
	}

	// Reset autoRoutingEnabled, set leanCatalog=true -> suppresses auto/*.
	if _, err := db.ExecContext(t.Context(), `DELETE FROM key_value WHERE namespace = 'settings' AND key = 'autoRoutingEnabled'`); err != nil {
		t.Fatal(err)
	}
	if _, err := db.ExecContext(t.Context(), `INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('settings', 'leanCatalog', 'true')`); err != nil {
		t.Fatal(err)
	}
	if _, ok := getRows()["auto/fast"]; ok {
		t.Fatal("expected leanCatalog=true to suppress auto/fast")
	}

	// Reset leanCatalog, block provider "auto" -> suppresses auto/*.
	if _, err := db.ExecContext(t.Context(), `DELETE FROM key_value WHERE namespace = 'settings' AND key = 'leanCatalog'`); err != nil {
		t.Fatal(err)
	}
	if _, err := db.ExecContext(t.Context(), `INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('settings', 'blockedProviders', '["auto"]')`); err != nil {
		t.Fatal(err)
	}
	if _, ok := getRows()["auto"]; ok {
		t.Fatal("expected blockedProviders=[auto] to suppress auto")
	}
}

func TestModels_GeminiOperatorModelName21907(t *testing.T) {
	defer goleak.VerifyNone(t)

	const ts = "2026-01-01T00:00:00Z"
	const customLabel = "Operator-selected Gemini name"
	db, _ := openGatewayTestDB(t)
	defer db.Close()

	_, err := db.ExecContext(t.Context(), `
		INSERT INTO provider_connections (id, provider, auth_type, name, priority, is_active, api_key, created_at, updated_at)
		VALUES ('conn-gem', 'gemini', 'apikey', 'Gemini', 1, 1, 'sk-gem', ?, ?)
	`, ts, ts)
	if err != nil {
		t.Fatal(err)
	}
	_, err = db.ExecContext(t.Context(), `
		INSERT INTO key_value (namespace, key, value) VALUES
		('settings', 'hideAutoCombos', 'true'),
		('customModels', 'gemini', '[{"id":"gemini-3.8-flash","name":"Operator-selected Gemini name","source":"manual"},{"id":"gemini-4-argon","name":"Stale imported label","source":"imported"},{"id":"gemini-missing-fixture","name":"Must not publish","source":"manual"}]')
	`)
	if err != nil {
		t.Fatal(err)
	}

	gw := NewGateway(GatewayDeps{
		DB:                   db,
		Store:                store.NewGatewayStore(db),
		DisableFallbackProxy: true,
		OwnsRateLimiter:      true,
	})
	gw.SetModelsCacheDisabled(true)
	defer gw.Close()
	router := NewRouter(gw)

	rec := httptest.NewRecorder()
	router.ServeHTTP(rec, httptest.NewRequest(http.MethodGet, "/api/v1/models?prefix=dual", nil))
	if rec.Code != http.StatusOK {
		t.Fatalf("status = %d, body = %s", rec.Code, rec.Body.String())
	}
	rows := indexModelsByID(decodeModelsList(t, rec.Body.Bytes()).Data)

	// Manual label overlays discovered row.
	flash, ok := rows["gemini/gemini-3.8-flash"]
	if !ok {
		t.Fatal("expected gemini/gemini-3.8-flash in catalog")
	}
	if flash["name"] != customLabel {
		t.Fatalf("gemini/gemini-3.8-flash name = %q, want %q", flash["name"], customLabel)
	}
	// Imported label must NOT override discovered row.
	argon, ok := rows["gemini/gemini-4-argon"]
	if !ok {
		t.Fatal("expected gemini/gemini-4-argon in catalog")
	}
	if argon["name"] == "Stale imported label" {
		t.Fatal("imported customModel label must not override discovered gemini row")
	}
	// Missing model must NOT be published as a standalone row.
	if _, ok := rows["gemini/gemini-missing-fixture"]; ok {
		t.Fatal("gemini customModel for missing model must not publish a standalone row")
	}

	// Combo collision must win with owned_by=combo and NOT receive operator label.
	insertTestCombo(t, db, "cmb-gem-collision", "gemini/gemini-3.8-flash", map[string]any{
		"strategy": "priority",
		"enabled":  true,
		"models":   []any{"gemini/gemini-4-argon"},
	})
	rec2 := httptest.NewRecorder()
	router.ServeHTTP(rec2, httptest.NewRequest(http.MethodGet, "/api/v1/models?prefix=dual", nil))
	if rec2.Code != http.StatusOK {
		t.Fatalf("status = %d, body = %s", rec2.Code, rec2.Body.String())
	}
	rows2 := indexModelsByID(decodeModelsList(t, rec2.Body.Bytes()).Data)
	collision := rows2["gemini/gemini-3.8-flash"]
	if collision["owned_by"] != "combo" {
		t.Fatalf("collision owned_by = %v, want combo", collision["owned_by"])
	}
	if collision["name"] == customLabel {
		t.Fatal("operator gemini label must not apply to colliding combo row")
	}
}

func TestModels_PrefixCacheKeyEligibilityAndOverlays(t *testing.T) {
	defer goleak.VerifyNone(t)

	t.Run("cache key encodes delimiters to prevent collisions", func(t *testing.T) {
		k1 := buildCacheKey(url.Values{"q": {"a&kind=chat"}})
		k2 := buildCacheKey(url.Values{"q": {"a"}, "kind": {"chat"}})
		if k1 == k2 {
			t.Fatalf("delimiter collision in cache key: %q == %q", k1, k2)
		}
	})

	t.Run("effective prefixMode respects settings and leanCatalog", func(t *testing.T) {
		if got := resolveModelsPrefixMode(url.Values{}, &store.GatewaySettings{ModelsCatalogPrefixMode: "alias"}); got != "alias" {
			t.Fatalf("got %q, want alias", got)
		}
		if got := resolveModelsPrefixMode(url.Values{}, &store.GatewaySettings{LeanCatalog: true, ModelsCatalogPrefixMode: "alias"}); got != "canonical" {
			t.Fatalf("leanCatalog got %q, want canonical", got)
		}
		if got := resolveModelsPrefixMode(url.Values{"prefix": {"dual"}}, &store.GatewaySettings{LeanCatalog: true}); got != "dual" {
			t.Fatalf("explicit query override got %q, want dual", got)
		}
		kAlias := buildModelsCacheKey(url.Values{}, nil, &store.GatewaySettings{ModelsCatalogPrefixMode: "alias"})
		kCanon := buildModelsCacheKey(url.Values{}, nil, &store.GatewaySettings{ModelsCatalogPrefixMode: "canonical"})
		if kAlias == kCanon {
			t.Fatalf("cache keys must differ for different effective prefix modes: %q", kAlias)
		}
	})

	t.Run("standalone custom model honors eligibility and prefix-aware ID, overlays existing row", func(t *testing.T) {
		db, _ := openGatewayTestDB(t)
		defer db.Close()
		seedModelsTestDB(t, db)
		if _, err := db.ExecContext(t.Context(), `
			INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES
			('customModels', 'api-airforce', '[{"id":"extra","name":"AF Extra"},{"id":"mistral-large-4","name":"Custom Mistral Name","inputTokenLimit":999999}]'),
			('customModels', 'anthropic', '[{"id":"inactive-custom","name":"Should Not Appear"}]')
		`); err != nil {
			t.Fatal(err)
		}

		gw := NewGateway(GatewayDeps{
			DB:                   db,
			Store:                store.NewGatewayStore(db),
			DisableFallbackProxy: true,
			OwnsRateLimiter:      true,
		})
		gw.SetModelsCacheDisabled(true)
		defer gw.Close()
		router := NewRouter(gw)

		recAlias := httptest.NewRecorder()
		router.ServeHTTP(recAlias, httptest.NewRequest(http.MethodGet, "/api/v1/models?prefix=alias", nil))
		if recAlias.Code != http.StatusOK {
			t.Fatalf("status = %d, body = %s", recAlias.Code, recAlias.Body.String())
		}
		rows := indexModelsByID(decodeModelsList(t, recAlias.Body.Bytes()).Data)
		if _, ok := rows["af/extra"]; !ok {
			t.Error("expected prefix=alias standalone custom model af/extra")
		}
		if _, ok := rows["api-airforce/extra"]; ok {
			t.Error("prefix=alias must not emit canonical api-airforce/extra")
		}
		if _, ok := rows["anthropic/inactive-custom"]; ok {
			t.Error("inactive provider custom model must not be advertised")
		}
		if mistral := rows["af/mistral-large-4"]; mistral == nil || mistral["name"] != "Custom Mistral Name" {
			t.Errorf("expected custom metadata overlay applied to af/mistral-large-4, got %#v", mistral)
		}
	})

	t.Run("lookupBareModelProvider excludes requiresProviderPrefix entries", func(t *testing.T) {
		gw := NewGateway(GatewayDeps{
			DisableFallbackProxy: true,
			OwnsRateLimiter:      true,
		})
		defer gw.Close()
		for _, lrModel := range []string{
			"deepseek-4.1-flash",
			"deepseek-4.1-flash-background",
			"glm-5.3-flash",
			"glm-5.3-flash-background",
			"muse-spark-open",
			"muse-spark-open-background",
		} {
			if got := gw.lookupBareModelProvider(lrModel, nil); got == "lunaroute" {
				t.Errorf("lookupBareModelProvider(%q) unexpectedly matched prefix-only provider lunaroute", lrModel)
			}
		}
	})

	t.Run("wildcard AllowedConnections keeps no-auth providers visible", func(t *testing.T) {
		db, _ := openGatewayTestDB(t)
		defer db.Close()
		gw := NewGateway(GatewayDeps{
			DB:                   db,
			Store:                store.NewGatewayStore(db),
			DisableFallbackProxy: true,
			OwnsRateLimiter:      true,
		})
		defer gw.Close()

		gw.ensureCatalogParsed()
		gw.noAuthProviders["kilo-gateway"] = catalogProviderMeta{Alias: "kg"}
		authWild := &AuthContext{APIKey: &store.GatewayAPIKey{ID: "ak-wild", AllowedConnections: []string{"*"}}}
		authRestricted := &AuthContext{APIKey: &store.GatewayAPIKey{ID: "ak-rest", AllowedConnections: []string{"conn-only"}}}
		req := httptest.NewRequest(http.MethodGet, "/api/v1/models", nil)

		wildRows, err := gw.buildModelsCatalog(req, authWild, nil, url.Values{})
		if err != nil {
			t.Fatalf("buildModelsCatalog wildcard error: %v", err)
		}
		wildHas := false
		for _, row := range wildRows {
			id, _ := row["id"].(string)
			ownedBy, _ := row["owned_by"].(string)
			if ownedBy == "kilo-gateway" || strings.HasPrefix(id, "kilo-gateway/") || strings.HasPrefix(id, "kg/") {
				wildHas = true
				break
			}
		}
		restRows, err := gw.buildModelsCatalog(req, authRestricted, nil, url.Values{})
		if err != nil {
			t.Fatalf("buildModelsCatalog restricted error: %v", err)
		}
		restHas := false
		for _, row := range restRows {
			id, _ := row["id"].(string)
			ownedBy, _ := row["owned_by"].(string)
			if ownedBy == "kilo-gateway" || strings.HasPrefix(id, "kilo-gateway/") || strings.HasPrefix(id, "kg/") {
				restHas = true
				break
			}
		}
		if !wildHas {
			t.Fatal("expected wildcard AllowedConnections=['*'] to preserve no-auth provider models")
		}
		if restHas {
			t.Fatal("expected restricted AllowedConnections=['conn-only'] to exclude no-auth provider models")
		}
	})

	t.Run("model aliases only emitted for eligible active providers", func(t *testing.T) {
		db, _ := openGatewayTestDB(t)
		defer db.Close()
		insertNodeWithBaseURL(t, db, "node-act", "openai-compatible", "nact", "chat", "https://mock.local/v1", "conn-act", "sk-act", 1)
		if _, err := db.ExecContext(t.Context(), `
			INSERT INTO key_value (namespace, key, value) VALUES
			('modelAliases', 'active-alias', 'nact/gpt-4o'),
			('modelAliases', 'inactive-alias', 'nonexistent-provider/gpt-4o')
		`); err != nil {
			t.Fatalf("insert aliases: %v", err)
		}
		gw := NewGateway(GatewayDeps{
			DB:                   db,
			Store:                store.NewGatewayStore(db),
			DisableFallbackProxy: true,
			OwnsRateLimiter:      true,
		})
		defer gw.Close()
		settings, err := gw.store.GetGatewaySettings(t.Context())
		if err != nil {
			t.Fatalf("GetGatewaySettings: %v", err)
		}
		req := httptest.NewRequest(http.MethodGet, "/api/v1/models", nil)
		rows, err := gw.buildModelsCatalog(req, nil, settings, url.Values{})
		if err != nil {
			t.Fatalf("buildModelsCatalog: %v", err)
		}
		indexed := indexModelsByID(rows)
		if _, ok := indexed["active-alias"]; !ok {
			t.Fatal("expected active-alias to be emitted")
		}
		if _, ok := indexed["inactive-alias"]; ok {
			t.Fatal("expected inactive-alias to be filtered out")
		}
	})

	t.Run("buildModelsCacheKey changes when key connection scope narrows", func(t *testing.T) {
		wide := &AuthContext{APIKey: &store.GatewayAPIKey{ID: "ak-same", AllowedConnections: []string{"c1", "c2"}}}
		reordered := &AuthContext{APIKey: &store.GatewayAPIKey{ID: "ak-same", AllowedConnections: []string{"c2", "c1"}}}
		narrowed := &AuthContext{APIKey: &store.GatewayAPIKey{ID: "ak-same", AllowedConnections: []string{"c1"}}}

		kWide := buildModelsCacheKey(url.Values{}, wide, nil)
		kReordered := buildModelsCacheKey(url.Values{}, reordered, nil)
		kNarrowed := buildModelsCacheKey(url.Values{}, narrowed, nil)
		if kWide != kReordered {
			t.Fatalf("expected order-independent scope key: %q vs %q", kWide, kReordered)
		}
		if kWide == kNarrowed {
			t.Fatalf("expected narrowed connection scope to change cache key: %q", kWide)
		}
	})
}

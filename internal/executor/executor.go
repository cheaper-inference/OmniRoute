package executor

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"maps"
	"net"
	"net/http"
	"net/netip"
	"net/url"
	"runtime"
	"strings"
	"sync"
	"time"

	"omniroute/internal/config"

	"github.com/tidwall/gjson"
)

const (
	defaultRequestTimeout = 120 * time.Second
	ollamaNativeChatURL   = "https://ollama.com/api/chat"
)

// Credentials contains the request-scoped provider credentials and connection overrides.
type Credentials struct {
	APIKey               string
	AccessToken          string
	ConnectionID         string
	ProviderSpecificData map[string]any
}

// ExecuteInput describes one provider request.
type ExecuteInput struct {
	Model         string
	Body          []byte
	Stream        bool
	Credentials   Credentials
	ClientHeaders http.Header
	Timeout       time.Duration
}

// Executor defines the provider request lifecycle.
type Executor interface {
	BuildURL(model string, body []byte, stream bool, credentials Credentials) string
	BuildHeaders(credentials Credentials, stream bool, clientHeaders http.Header, model string) http.Header
	TransformBody(model string, body []byte, stream bool, credentials Credentials) ([]byte, error)
	Execute(ctx context.Context, input ExecuteInput) (*http.Response, error)
}

type providerConfig struct {
	ID               string            `json:"id"`
	BaseURL          string            `json:"baseUrl"`
	ResponsesBaseURL string            `json:"responsesBaseUrl"`
	MessagesURL      string            `json:"messagesUrl"`
	ExtraHeaders     map[string]string `json:"extraHeaders"`
	TimeoutMs        int               `json:"timeoutMs"`
}

// DefaultExecutor implements the shared OpenAI-compatible provider transport and
// the request-specific URL/body differences for Muse Code, Ollama Cloud, and
// DigitalOcean.
type DefaultExecutor struct {
	provider string
	config   providerConfig
	client   *http.Client
}

var (
	sharedClientOnce sync.Once
	sharedClient     *http.Client
)

// HTTPTransportConfig configures a shared *http.Transport.
type HTTPTransportConfig struct {
	MaxIdleConns          int           // default: 100
	MaxIdleConnsPerHost   int           // default: 20
	IdleConnTimeout       time.Duration // default: 90s
	ResponseHeaderTimeout time.Duration // 0 disables (executor SSE); callers set 60s/120s
	TLSHandshakeTimeout   time.Duration // default: 10s
	ExpectContinueTimeout time.Duration // default: 1s
	AllowPrivateIPs       bool          // false: SSRF metadata-blocking DialContext; true: loopback/trusted sidecar
}

// NewHTTPTransport builds a tuned *http.Transport cloned from http.DefaultTransport.
func NewHTTPTransport(cfg HTTPTransportConfig) *http.Transport {
	transport := http.DefaultTransport.(*http.Transport).Clone()
	transport.ForceAttemptHTTP2 = true
	if cfg.MaxIdleConns > 0 {
		transport.MaxIdleConns = cfg.MaxIdleConns
	} else {
		transport.MaxIdleConns = 100
	}
	if cfg.MaxIdleConnsPerHost > 0 {
		transport.MaxIdleConnsPerHost = cfg.MaxIdleConnsPerHost
	} else {
		transport.MaxIdleConnsPerHost = 20
	}
	if cfg.IdleConnTimeout > 0 {
		transport.IdleConnTimeout = cfg.IdleConnTimeout
	} else {
		transport.IdleConnTimeout = 90 * time.Second
	}
	transport.ResponseHeaderTimeout = cfg.ResponseHeaderTimeout
	if cfg.TLSHandshakeTimeout > 0 {
		transport.TLSHandshakeTimeout = cfg.TLSHandshakeTimeout
	} else {
		transport.TLSHandshakeTimeout = 10 * time.Second
	}
	if cfg.ExpectContinueTimeout > 0 {
		transport.ExpectContinueTimeout = cfg.ExpectContinueTimeout
	} else {
		transport.ExpectContinueTimeout = 1 * time.Second
	}
	if !cfg.AllowPrivateIPs {
		dialer := &net.Dialer{Timeout: 30 * time.Second, KeepAlive: 30 * time.Second}
		transport.DialContext = func(ctx context.Context, network, address string) (net.Conn, error) {
			host, port, err := net.SplitHostPort(address)
			if err != nil {
				return nil, err
			}
			if isCloudMetadataHost(host) {
				return nil, errors.New("blocked cloud-metadata endpoint")
			}
			addresses, err := net.DefaultResolver.LookupIPAddr(ctx, host)
			if err != nil {
				return nil, err
			}
			for _, candidate := range addresses {
				if isCloudMetadataIP(candidate.IP) {
					return nil, errors.New("blocked cloud-metadata endpoint")
				}
			}
			var lastErr error
			for _, candidate := range addresses {
				conn, dialErr := dialer.DialContext(ctx, network, net.JoinHostPort(candidate.IP.String(), port))
				if dialErr == nil {
					return conn, nil
				}
				lastErr = dialErr
			}
			if lastErr == nil {
				lastErr = errors.New("host resolved to no addresses")
			}
			return nil, lastErr
		}
	}
	return transport
}

// New creates an executor backed by the embedded provider registry and shared HTTP client.
func New(provider string) (*DefaultExecutor, error) {
	rawProvider := gjson.GetBytes(config.GetCatalog().ProviderRegistry, provider)
	if !rawProvider.Exists() {
		return nil, fmt.Errorf("unknown provider %q", provider)
	}
	var cfg providerConfig
	if err := json.Unmarshal([]byte(rawProvider.Raw), &cfg); err != nil {
		return nil, fmt.Errorf("decode provider %q config: %w", provider, err)
	}
	if cfg.ID == "" {
		cfg.ID = provider
	}
	sharedClientOnce.Do(func() {
		sharedClient = &http.Client{
			Transport: NewHTTPTransport(HTTPTransportConfig{
				MaxIdleConns:        100,
				MaxIdleConnsPerHost: 10,
				IdleConnTimeout:     90 * time.Second,
			}),
			CheckRedirect: func(*http.Request, []*http.Request) error {
				return http.ErrUseLastResponse
			},
		}
	})
	return &DefaultExecutor{provider: provider, config: cfg, client: sharedClient}, nil
}

// BuildURL selects the endpoint for a request using provider registry defaults
// and request-specific base URL overrides.
func (e *DefaultExecutor) BuildURL(model string, body []byte, _ bool, credentials Credentials) string {
	customBase := strings.TrimRight(customBaseURL(credentials), "/")
	if bodyModel := modelFromJSON(body, model); bodyModel != "" {
		model = bodyModel
	}

	switch e.provider {
	case "ollama-cloud":
		if customBase == "" && isOllamaNativeEligibleBody(body) {
			return ollamaNativeChatURL
		}
	case "muse-code":
		if customBase != "" {
			return normalizeOpenAIEndpoint(customBase, "responses")
		}
		if e.config.BaseURL != "" {
			return e.config.BaseURL
		}
	case "digitalocean":
		if customBase != "" {
			switch digitalOceanTarget(model) {
			case "claude":
				return normalizeOpenAIEndpoint(customBase, "messages")
			case "openai-responses":
				return normalizeOpenAIEndpoint(customBase, "responses")
			}
			return normalizeOpenAIEndpoint(customBase, "chat/completions")
		}
		switch digitalOceanTarget(model) {
		case "claude":
			if e.config.MessagesURL != "" {
				return e.config.MessagesURL
			}
		case "openai-responses":
			if e.config.ResponsesBaseURL != "" {
				return e.config.ResponsesBaseURL
			}
		}
	}
	if customBase != "" {
		return normalizeOpenAIEndpoint(customBase, "chat/completions")
	}
	return e.config.BaseURL
}

func normalizeOpenAIEndpoint(base, endpoint string) string {
	lower := strings.ToLower(base)
	for _, suffix := range []string{"/chat/completions", "/responses", "/messages", "/chat"} {
		if prefix, ok := strings.CutSuffix(lower, suffix); ok {
			base = base[:len(prefix)]
			break
		}
	}
	base = strings.TrimRight(base, "/")
	if strings.HasSuffix(strings.ToLower(base), "/v1") {
		return base + "/" + endpoint
	}
	return base + "/v1/" + endpoint
}

func isCloudMetadataHost(host string) bool {
	host = strings.TrimSuffix(strings.ToLower(host), ".")
	switch host {
	case "metadata.google.internal", "metadata.goog", "100.100.100.200",
		"168.63.129.16", "192.0.0.192":
		return true
	}
	if strings.HasPrefix(host, "169.254.") {
		return true
	}
	ip, err := netip.ParseAddr(host)
	return err == nil && isCloudMetadataIP(net.IP(ip.AsSlice()))
}

func isCloudMetadataIP(ip net.IP) bool {
	if v4 := ip.To4(); v4 != nil {
		if v4[0] == 169 && v4[1] == 254 {
			return true
		}
		// Match Alibaba (100.100.100.200), Azure (168.63.129.16), and Oracle/OCI (192.0.0.192) metadata IPs.
		if v4[0] == 100 && v4[1] == 100 && v4[2] == 100 && v4[3] == 200 {
			return true
		}
		if v4[0] == 168 && v4[1] == 63 && v4[2] == 129 && v4[3] == 16 {
			return true
		}
		if v4[0] == 192 && v4[1] == 0 && v4[2] == 0 && v4[3] == 192 {
			return true
		}
		return false
	}
	addr, ok := netip.AddrFromSlice(ip)
	if !ok {
		return false
	}
	addr = addr.Unmap()
	metadata, _ := netip.ParseAddr("fd00:ec2::254")
	return addr == metadata
}

func validateOutboundURL(raw string) error {
	parsed, err := url.Parse(raw)
	if err != nil {
		return fmt.Errorf("invalid outbound URL: %w", err)
	}
	if (parsed.Scheme != "http" && parsed.Scheme != "https") || parsed.Hostname() == "" {
		return fmt.Errorf("invalid outbound URL protocol or host")
	}
	if parsed.User != nil {
		return errors.New("blocked outbound URL with embedded credentials")
	}
	if isCloudMetadataHost(parsed.Hostname()) {
		return errors.New("blocked cloud-metadata endpoint")
	}
	return nil
}

// BuildHeaders combines provider headers, filtered client metadata, and auth.
func (e *DefaultExecutor) BuildHeaders(credentials Credentials, stream bool, clientHeaders http.Header, model string) http.Header {
	headers := make(http.Header)
	for key, value := range e.config.ExtraHeaders {
		headers.Set(key, value)
	}
	for key, values := range clientHeaders {
		if shouldForwardHeader(key) && (e.provider != "muse-code" || !isForeignMuseHeader(key)) {
			for _, value := range values {
				headers.Add(key, value)
			}
		}
	}
	// Let Go's http.Transport negotiate Accept-Encoding and transparently decompress responses.
	headers.Del("Accept-Encoding")
	headers.Set("Content-Type", "application/json")
	if stream {
		headers.Set("Accept", "text/event-stream")
	} else {
		headers.Set("Accept", "application/json")
	}
	token := credentials.AccessToken
	if token == "" {
		token = credentials.APIKey
	}
	if token != "" {
		headers.Set("Authorization", "Bearer "+token)
	}
	if e.provider == "digitalocean" && digitalOceanTarget(model) == "claude" {
		headers.Del("anthropic-beta")
		headers.Set("anthropic-version", "2023-06-01")
	}
	if e.provider == "muse-code" {
		osName, archName := runtime.GOOS, runtime.GOARCH
		if osName == "darwin" {
			osName = "macos"
		} else if osName == "win32" {
			osName = "windows"
		}
		if archName == "amd64" {
			archName = "x86_64"
		} else if archName == "arm64" {
			archName = "aarch64"
		}
		headers.Set("User-Agent", fmt.Sprintf(
			"muse-build/1.4.14 (non-interactive; %s-%s; build dec7d7497fecdad135ec5835a8161dbc92e55b58)",
			osName, archName,
		))
		headers.Set("X-Client-Id", "tbh:exec")
		session := randomHex(16)
		headers.Set("X-Tbh-Session-Id", session)
		headers.Set("X-Meta-Ai-Gateway-Session-Id", session)
		headers.Set("X-Tbh-Thread-Id", session)
		headers.Set("X-Tbh-Root-Session-Id", session)
		headers.Set("X-Tbh-Agent-Role", "main")
		headers.Set("traceparent", "00-"+randomHex(16)+"-"+randomHex(8)+"-01")
	}
	return headers
}

func isForeignMuseHeader(name string) bool {
	lower := strings.ToLower(name)
	return strings.HasPrefix(lower, "x-opencode-") || lower == "x-session-id" ||
		lower == "x-session-affinity" || lower == "x-title" || lower == "http-referer"
}

func shouldForwardHeader(name string) bool {
	lower := strings.ToLower(name)
	switch lower {
	case "authorization", "proxy-authorization", "cookie", "host", "content-length",
		"accept-encoding", "x-api-key", "x-goog-api-key", "set-cookie", "connection",
		"keep-alive", "proxy-connection", "transfer-encoding", "upgrade":
		return false
	}
	for _, sensitive := range []string{"authorization", "cookie", "key", "token", "secret", "password"} {
		if strings.Contains(lower, sensitive) {
			return false
		}
	}
	return true
}

// TransformBody applies the generic cleanup and the three specialized provider
// request formats without mutating the caller's byte slice.
func (e *DefaultExecutor) TransformBody(model string, body []byte, stream bool, credentials Credentials) ([]byte, error) {
	return e.transformBodyWithOllamaEligibility(model, body, stream, credentials, nil)
}

func (e *DefaultExecutor) transformBodyWithOllamaEligibility(model string, body []byte, stream bool, credentials Credentials, precomputedOllamaNative *bool) ([]byte, error) {
	var value map[string]any
	if err := json.Unmarshal(body, &value); err != nil {
		return nil, fmt.Errorf("decode request body: %w", err)
	}
	// Evaluate Ollama native eligibility against the original body before cleanup strips fields like prompt_cache_retention.
	ollamaNativeEligible := false
	if e.provider == "ollama-cloud" && customBaseURL(credentials) == "" {
		if precomputedOllamaNative != nil {
			ollamaNativeEligible = *precomputedOllamaNative
		} else {
			ollamaNativeEligible = nativeEligible(value)
		}
	}
	museRetention, hasMuseRetention := value["prompt_cache_retention"].(string)
	cleanBaseRequestBody(value)
	switch e.provider {
	case "muse-code":
		if !hasMuseRetention {
			museRetention = "24h"
		}
		value["prompt_cache_retention"] = museRetention
		for _, field := range []string{"max_output_tokens", "max_tokens"} {
			if tokens, ok := value[field].(float64); ok && tokens < 512 {
				value[field] = 512
			}
		}
	case "ollama-cloud":
		if ollamaNativeEligible {
			return transformOllamaRequest(value, model, stream)
		}
	case "digitalocean":
		target := digitalOceanTarget(modelFromBody(value, model))
		if target == "claude" {
			stripClaudeBillingLine(value)
			return json.Marshal(value)
		}
		if target == "openai-responses" {
			delete(value, "stream_options")
			return json.Marshal(value)
		}
	}
	if stream && e.provider != "muse-code" {
		if _, ok := value["stream_options"]; !ok && e.provider != "muse-code" {
			value["stream_options"] = map[string]any{"include_usage": true}
		}
		value["stream"] = true
	} else {
		delete(value, "stream_options")
	}
	return json.Marshal(value)
}

func customBaseURL(credentials Credentials) string {
	value, _ := credentials.ProviderSpecificData["baseUrl"].(string)
	return strings.TrimSpace(value)
}

func cleanEmptyToolDescriptions(value map[string]any) {
	tools, ok := value["tools"].([]any)
	if !ok {
		return
	}
	for _, raw := range tools {
		tool, ok := raw.(map[string]any)
		if !ok {
			continue
		}
		fn, ok := tool["function"].(map[string]any)
		if !ok {
			continue
		}
		if fn["description"] == "" {
			delete(fn, "description")
		}
		name, ok := fn["name"].(string)
		if !ok || strings.TrimSpace(name) == "" {
			fn["name"] = "unnamed_tool"
		}
	}
}

func cleanBaseRequestBody(value map[string]any) {
	cleanEmptyToolDescriptions(value)
	delete(value, "prompt_cache_retention")
	for _, field := range []string{
		"_claudeCodeRequiresLowercaseToolNames",
		"_nativeCodexPassthrough",
		"_nativeXaiResponsesPassthrough",
		"_nativeOpenAICompatibleResponsesPassthrough",
	} {
		delete(value, field)
	}
	for key := range value {
		if strings.HasPrefix(key, "_omniroute") {
			delete(value, key)
		}
	}
	for _, key := range []string{"user", "stop", "seed", "response_format"} {
		if value[key] == "" {
			delete(value, key)
		}
	}
}

func modelFromBody(value map[string]any, fallback string) string {
	model, ok := value["model"].(string)
	if ok && model != "" {
		return model
	}
	return fallback
}

func modelFromJSON(body []byte, fallback string) string {
	var value map[string]any
	if json.Unmarshal(body, &value) != nil {
		return fallback
	}
	return modelFromBody(value, fallback)
}

func digitalOceanTarget(model string) string {
	model = strings.TrimPrefix(model, "digitalocean/")
	if strings.HasPrefix(model, "anthropic-claude-") {
		return "claude"
	}
	switch model {
	case "openai-gpt-5.5", "openai-gpt-5.4", "openai-gpt-5.4-mini",
		"openai-gpt-5.4-nano", "openai-gpt-5.4-pro", "openai-gpt-6-astra",
		"openai-gpt-6-1-sol", "openai-gpt-6.1-terra", "openai-gpt-6-sol":
		return "openai-responses"
	default:
		return "openai"
	}
}

func stripClaudeBillingLine(value map[string]any) {
	system, ok := value["system"].(string)
	if ok {
		const billingPrefix = "x-anthropic-billing-header:"
		if strings.HasPrefix(strings.ToLower(system), billingPrefix) {
			if _, rest, found := strings.Cut(system, "\n"); found && strings.TrimSpace(rest) != "" {
				value["system"] = rest
			} else {
				delete(value, "system")
			}
		}
		return
	}
	blocks, ok := value["system"].([]any)
	if !ok {
		return
	}
	filtered := make([]any, 0, len(blocks))
	for _, raw := range blocks {
		block, ok := raw.(map[string]any)
		if !ok {
			filtered = append(filtered, raw)
			continue
		}
		text, ok := block["text"].(string)
		if !ok || !strings.HasPrefix(strings.ToLower(text), "x-anthropic-billing-header:") {
			filtered = append(filtered, raw)
			continue
		}
		if _, rest, found := strings.Cut(text, "\n"); found && strings.TrimSpace(rest) != "" {
			copyBlock := make(map[string]any, len(block))
			maps.Copy(copyBlock, block)
			copyBlock["text"] = rest
			filtered = append(filtered, copyBlock)
		}
	}
	value["system"] = filtered
}

func isOllamaNativeEligibleBody(body []byte) bool {
	var decoded map[string]any
	return json.Unmarshal(body, &decoded) == nil && nativeEligible(decoded)
}

func nativeEligible(value map[string]any) bool {
	messages, ok := value["messages"].([]any)
	if !ok {
		return false
	}
	allowed := map[string]bool{
		"model": true, "messages": true, "stream": true, "stream_options": true,
		"tools": true, "tool_choice": true, "parallel_tool_calls": true, "n": true,
		"temperature": true, "top_p": true, "seed": true, "stop": true,
		"max_tokens": true, "max_completion_tokens": true, "frequency_penalty": true,
		"presence_penalty": true,
	}
	for key := range value {
		if !allowed[key] {
			return false
		}
	}
	if model, ok := value["model"]; ok {
		if _, ok := model.(string); !ok {
			return false
		}
	}
	if stream, ok := value["stream"]; ok {
		if _, ok := stream.(bool); !ok {
			return false
		}
	}
	if opts, ok := value["stream_options"]; ok {
		options, ok := opts.(map[string]any)
		if !ok || !onlyKeys(options, "include_usage") {
			return false
		}
		if usage, ok := options["include_usage"]; ok {
			if _, ok := usage.(bool); !ok {
				return false
			}
		}
	}
	for _, field := range []string{"temperature", "top_p", "frequency_penalty", "presence_penalty"} {
		if raw, ok := value[field]; ok {
			if _, ok := raw.(float64); !ok {
				return false
			}
		}
	}
	for _, field := range []string{"max_tokens", "max_completion_tokens", "seed"} {
		if raw, ok := value[field]; ok {
			number, ok := raw.(float64)
			if !ok || number != float64(int64(number)) {
				return false
			}
		}
	}
	if stop, ok := value["stop"]; ok {
		switch raw := stop.(type) {
		case nil, string:
		case []any:
			for _, item := range raw {
				if _, ok := item.(string); !ok {
					return false
				}
			}
		default:
			return false
		}
	}
	if choice, ok := value["tool_choice"]; ok && choice != "auto" {
		return false
	}
	if calls, ok := value["parallel_tool_calls"]; ok && calls != true {
		return false
	}
	if count, ok := value["n"]; ok && count != float64(1) {
		return false
	}
	if tools, ok := value["tools"]; ok && !validOllamaTools(tools) {
		return false
	}

	toolNames := make(map[string]string)
	for _, raw := range messages {
		message, ok := raw.(map[string]any)
		if !ok || !validOllamaMessage(message) {
			return false
		}
		if calls, ok := message["tool_calls"].([]any); ok {
			for _, rawCall := range calls {
				call := rawCall.(map[string]any)
				fn := call["function"].(map[string]any)
				toolNames[call["id"].(string)] = fn["name"].(string)
			}
		}
	}
	for _, raw := range messages {
		message := raw.(map[string]any)
		if message["role"] == "tool" {
			name, _ := message["name"].(string)
			callID, _ := message["tool_call_id"].(string)
			if name == "" && toolNames[callID] == "" {
				return false
			}
		} else if message["name"] != nil {
			return false
		}
	}
	return true
}

func onlyKeys(value map[string]any, keys ...string) bool {
	allowed := make(map[string]bool, len(keys))
	for _, key := range keys {
		allowed[key] = true
	}
	for key := range value {
		if !allowed[key] {
			return false
		}
	}
	return true
}

func validOllamaMessage(message map[string]any) bool {
	if !onlyKeys(message, "role", "content", "name", "reasoning_content", "tool_call_id", "tool_calls") {
		return false
	}
	role, ok := message["role"].(string)
	if !ok || (role != "system" && role != "user" && role != "assistant" && role != "tool") {
		return false
	}
	if content, ok := message["content"]; ok && content != nil {
		if _, ok := content.(string); !ok {
			return false
		}
	}
	for _, field := range []string{"name", "tool_call_id"} {
		if value, ok := message[field]; ok {
			if _, ok := value.(string); !ok {
				return false
			}
		}
	}
	if reasoning, ok := message["reasoning_content"]; ok && reasoning != nil {
		if _, ok := reasoning.(string); !ok {
			return false
		}
	}
	if calls, ok := message["tool_calls"]; ok {
		values, ok := calls.([]any)
		if !ok {
			return false
		}
		for _, raw := range values {
			call, ok := raw.(map[string]any)
			if !ok || !onlyKeys(call, "id", "type", "function") || call["type"] != "function" {
				return false
			}
			if _, ok := call["id"].(string); !ok {
				return false
			}
			fn, ok := call["function"].(map[string]any)
			if !ok || !onlyKeys(fn, "name", "arguments") {
				return false
			}
			if _, ok := fn["name"].(string); !ok {
				return false
			}
			if args, ok := fn["arguments"]; ok {
				argumentString, ok := args.(string)
				if !ok {
					return false
				}
				var object map[string]any
				if err := json.Unmarshal([]byte(argumentString), &object); err != nil || object == nil {
					return false
				}
			}
		}
	}
	return true
}

func validOllamaTools(value any) bool {
	tools, ok := value.([]any)
	if !ok {
		return false
	}
	for _, raw := range tools {
		tool, ok := raw.(map[string]any)
		if !ok || !onlyKeys(tool, "type", "function") || tool["type"] != "function" {
			return false
		}
		fn, ok := tool["function"].(map[string]any)
		if !ok || !onlyKeys(fn, "name", "description", "parameters", "strict") {
			return false
		}
		if _, ok := fn["name"].(string); !ok {
			return false
		}
		if description, ok := fn["description"]; ok {
			if _, ok := description.(string); !ok {
				return false
			}
		}
		if parameters, ok := fn["parameters"]; ok {
			if _, ok := parameters.(map[string]any); !ok {
				return false
			}
		}
		if strict, ok := fn["strict"]; ok && strict != nil && strict != false {
			return false
		}
	}
	return true
}

func transformOllamaRequest(value map[string]any, model string, stream bool) ([]byte, error) {
	messages, _ := value["messages"].([]any)
	nativeMessages := make([]map[string]any, 0, len(messages))
	toolNames := make(map[string]string)
	for _, raw := range messages {
		message := raw.(map[string]any)
		calls, _ := message["tool_calls"].([]any)
		for _, rawCall := range calls {
			call := rawCall.(map[string]any)
			fn := call["function"].(map[string]any)
			toolNames[call["id"].(string)] = fn["name"].(string)
		}
	}
	for _, raw := range messages {
		message := raw.(map[string]any)
		role, _ := message["role"].(string)
		content, _ := message["content"].(string)
		native := map[string]any{
			"role": role, "content": content,
		}
		if role == "tool" {
			callID, _ := message["tool_call_id"].(string)
			name, _ := message["name"].(string)
			if name == "" {
				name = toolNames[callID]
			}
			native["tool_name"] = name
		} else {
			if thinking, ok := message["reasoning_content"]; ok && thinking != nil {
				native["thinking"] = thinking
			}
			if calls, ok := message["tool_calls"].([]any); ok {
				nativeCalls := make([]any, 0, len(calls))
				for index, rawCall := range calls {
					call := rawCall.(map[string]any)
					fn := call["function"].(map[string]any)
					arguments := map[string]any{}
					if rawArgs, ok := fn["arguments"].(string); ok {
						if err := json.Unmarshal([]byte(rawArgs), &arguments); err != nil {
							return nil, fmt.Errorf("executor: decode tool arguments: %w", err)
						}
					}
					nativeCalls = append(nativeCalls, map[string]any{
						"type": "function",
						"function": map[string]any{
							"index": index, "name": fn["name"], "arguments": arguments,
						},
					})
				}
				native["tool_calls"] = nativeCalls
			}
		}
		nativeMessages = append(nativeMessages, native)
	}
	outboundModel := modelFromBody(value, model)
	options := map[string]any{}
	// Deterministic precedence: max_completion_tokens wins over max_tokens.
	if v, ok := value["max_completion_tokens"]; ok {
		options["num_predict"] = v
	} else if v, ok := value["max_tokens"]; ok {
		options["num_predict"] = v
	}
	for source, target := range map[string]string{
		"temperature": "temperature", "top_p": "top_p", "seed": "seed",
		"frequency_penalty": "frequency_penalty", "presence_penalty": "presence_penalty",
	} {
		if v, ok := value[source]; ok {
			options[target] = v
		}
	}
	if stop, ok := value["stop"]; ok {
		switch stopValue := stop.(type) {
		case string:
			options["stop"] = []string{stopValue}
		case []any:
			options["stop"] = stopValue
		}
	}
	request := map[string]any{
		"model": outboundModel, "stream": stream,
		"messages": nativeMessages, "options": options,
	}
	if tools, ok := value["tools"]; ok {
		toolsList := tools.([]any)
		nativeTools := make([]any, 0, len(toolsList))
		for _, rawTool := range toolsList {
			tool := rawTool.(map[string]any)
			function := tool["function"].(map[string]any)
			nativeFunction := map[string]any{"name": function["name"]}
			if description, exists := function["description"]; exists {
				nativeFunction["description"] = description
			}
			if parameters, exists := function["parameters"]; exists {
				nativeFunction["parameters"] = parameters
			}
			nativeTools = append(nativeTools, map[string]any{
				"type": "function", "function": nativeFunction,
			})
		}
		request["tools"] = nativeTools
	}
	return json.Marshal(request)
}

// Execute builds and sends one upstream request. Upstream status codes and
// response bodies are deliberately returned unchanged for the caller to handle.
func (e *DefaultExecutor) Execute(ctx context.Context, input ExecuteInput) (*http.Response, error) {
	if ctx == nil {
		return nil, errors.New("executor: nil context")
	}
	timeout := input.Timeout
	if timeout <= 0 {
		timeout = defaultRequestTimeout
		if e.config.TimeoutMs > 0 {
			timeout = time.Duration(e.config.TimeoutMs) * time.Millisecond
		}
	}
	requestCtx, cancel := context.WithTimeout(ctx, timeout)
	// Decide Ollama native vs compat once from the original request body and reuse across URL, payload, and response conversion.
	useOllamaNative := e.provider == "ollama-cloud" && customBaseURL(input.Credentials) == "" && isOllamaNativeEligibleBody(input.Body)
	body, err := e.transformBodyWithOllamaEligibility(input.Model, input.Body, input.Stream, input.Credentials, &useOllamaNative)
	if err != nil {
		cancel()
		return nil, err
	}
	var url string
	if useOllamaNative {
		url = ollamaNativeChatURL
	} else {
		url = e.BuildURL(input.Model, input.Body, input.Stream, input.Credentials)
	}
	if err := validateOutboundURL(url); err != nil {
		cancel()
		return nil, err
	}
	request, err := http.NewRequestWithContext(requestCtx, http.MethodPost, url, bytes.NewReader(body))
	if err != nil {
		cancel()
		return nil, fmt.Errorf("build upstream request: %w", err)
	}
	request.Header = e.BuildHeaders(
		input.Credentials, input.Stream, input.ClientHeaders,
		modelFromJSON(input.Body, input.Model),
	)
	response, err := e.client.Do(request)
	if err != nil {
		cancel()
		return nil, err
	}
	response.Body = &cancelOnCloseReadCloser{ReadCloser: response.Body, cancel: cancel}
	if useOllamaNative && isOllamaNativeResponse(response) {
		if err := transformOllamaResponse(response, input.Model); err != nil {
			_, _ = io.Copy(io.Discard, io.LimitReader(response.Body, 64<<10))
			if closeErr := response.Body.Close(); closeErr != nil {
				return nil, errors.Join(err, closeErr)
			}
			return nil, err
		}
	}
	return response, nil
}

type cancelOnCloseReadCloser struct {
	io.ReadCloser
	cancel context.CancelFunc
	once   sync.Once
}

func (r *cancelOnCloseReadCloser) Close() error {
	err := r.ReadCloser.Close()
	r.once.Do(r.cancel)
	return err
}

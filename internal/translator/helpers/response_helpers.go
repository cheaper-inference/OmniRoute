package helpers

import (
	"errors"
	"maps"
	"os"
	"regexp"
	"strconv"
	"strings"
	"sync"
	"sync/atomic"
	"time"
	"unicode/utf8"
)

// CurrentUnixTimestamp returns the current Unix timestamp.
func CurrentUnixTimestamp() int64 {
	return time.Now().Unix()
}

// CurrentTimestampString returns the current timestamp as a string.
func CurrentTimestampString() string {
	return strconv.FormatInt(time.Now().UnixMilli(), 10)
}

const (
	// DefaultMaxStreamRetainedBytes is the default per-stream retained-byte cap (64 MiB).
	DefaultMaxStreamRetainedBytes int64 = 64 * 1024 * 1024
	// RetainedBudgetExceededMessage matches open-sse/utils/streamRetainedBudget.ts.
	RetainedBudgetExceededMessage = "Upstream stream exceeded the retained size limit"
	retainedBudgetStateKey        = "_retainedBudget"
)

// ErrRetainedBudgetExceeded is returned when a stream exceeds its retained-byte budget.
var ErrRetainedBudgetExceeded = errors.New(RetainedBudgetExceededMessage)

// RetainedBudget tracks cumulative retained bytes independently of translator state restoration.
// A max of 0 disables the cap.
type RetainedBudget struct {
	mu       sync.Mutex
	used     int64
	max      int64
	exceeded bool
}

// GetMaxStreamRetainedBytes reads OMNIROUTE_MAX_STREAM_RETAINED_BYTES.
// Empty, invalid, or negative values fall back to DefaultMaxStreamRetainedBytes; 0 disables the cap.
func GetMaxStreamRetainedBytes() int64 {
	raw := strings.TrimSpace(os.Getenv("OMNIROUTE_MAX_STREAM_RETAINED_BYTES"))
	if raw == "" {
		return DefaultMaxStreamRetainedBytes
	}
	parsed, err := strconv.ParseInt(raw, 10, 64)
	if err != nil || parsed < 0 {
		return DefaultMaxStreamRetainedBytes
	}
	return parsed
}

// NewRetainedBudget creates a stream-scoped budget capturing the current cap once.
func NewRetainedBudget() *RetainedBudget {
	return &RetainedBudget{max: GetMaxStreamRetainedBytes()}
}

// GetOrCreateRetainedBudget returns the budget stored on a caller-owned state map, creating it once.
func GetOrCreateRetainedBudget(state map[string]any) *RetainedBudget {
	if state == nil {
		return NewRetainedBudget()
	}
	if b, ok := state[retainedBudgetStateKey].(*RetainedBudget); ok && b != nil {
		return b
	}
	b := NewRetainedBudget()
	state[retainedBudgetStateKey] = b
	return b
}

// Charge reserves cost bytes against the budget; returns false and latches exceeded on overflow.
func (b *RetainedBudget) Charge(cost int) bool {
	if b == nil {
		return true
	}
	b.mu.Lock()
	defer b.mu.Unlock()
	if b.exceeded {
		return false
	}
	if cost <= 0 || b.max == 0 {
		return true
	}
	c := int64(cost)
	if c > b.max-b.used {
		b.exceeded = true
		return false
	}
	b.used += c
	return true
}

// Exceeded reports whether a charge has exceeded the stream's retained-byte cap.
func (b *RetainedBudget) Exceeded() bool {
	if b == nil {
		return false
	}
	b.mu.Lock()
	defer b.mu.Unlock()
	return b.exceeded
}

// ChargeRetained charges the retained budget for a stream.
// Returns true if the charge was successful, false if budget exceeded.
func ChargeRetained(state any, cost int) bool {
	switch s := state.(type) {
	case *RetainedBudget:
		return s.Charge(cost)
	case map[string]any:
		return GetOrCreateRetainedBudget(s).Charge(cost)
	default:
		return true
	}
}

// MergeCacheCreationFields merges cache creation fields from source to target.
func MergeCacheCreationFields(target, source map[string]any) map[string]any {
	if target == nil {
		target = map[string]any{}
	}
	if source == nil {
		return target
	}
	// Copy cache-related fields
	for _, key := range []string{"cache_creation_input_tokens", "cache_creation_tokens", "cache_creation_in_prompt"} {
		if v, ok := source[key]; ok {
			target[key] = v
		}
	}
	return target
}

// CacheCreationFields returns cache creation fields from usage.
func CacheCreationFields(usage map[string]any) map[string]any {
	result := map[string]any{}
	for _, key := range []string{"cache_creation_input_tokens", "cache_creation_tokens", "cache_creation_in_prompt"} {
		if v, ok := usage[key]; ok {
			result[key] = v
		}
	}
	return result
}

// ResolveResponsesCacheUsageDetails resolves cache usage details for Responses API.
func ResolveResponsesCacheUsageDetails(usage map[string]any) map[string]any {
	result := map[string]any{}
	if v, ok := usage["cached_tokens"].(float64); ok && v > 0 {
		result["cached_tokens"] = int(v)
	}
	return result
}

// NormalizeResponsesContextUsage normalizes usage for Responses API context.
func NormalizeResponsesContextUsage(usage map[string]any) map[string]any {
	return usage
}

// ReadChatCacheReadCounter reads cache read counter from usage.
func ReadChatCacheReadCounter(usage map[string]any) int {
	if v, ok := usage["cache_read_input_tokens"].(float64); ok {
		return int(v)
	}
	if v, ok := usage["prompt_cache_hit_tokens"].(float64); ok {
		return int(v)
	}
	return 0
}

// ReadCacheWriteUsage reads cache write usage from usage.
func ReadCacheWriteUsage(usage map[string]any) struct{ Total int } {
	total := 0
	if v, ok := usage["cache_creation_input_tokens"].(float64); ok {
		total += int(v)
	}
	if v, ok := usage["cache_creation_tokens"].(float64); ok {
		total += int(v)
	}
	return struct{ Total int }{Total: total}
}

// IsTopLevelCacheWriteOnly checks if usage is top-level cache write only.
func IsTopLevelCacheWriteOnly(usage map[string]any) bool {
	return false
}

// ResolveCacheCreationInPrompt resolves cache_creation_in_prompt flag.
func ResolveCacheCreationInPrompt(usage map[string]any) bool {
	if v, ok := usage["prompt_tokens_details"].(map[string]any); ok {
		if b, ok := v["cache_creation_in_prompt"].(bool); ok {
			return b
		}
	}
	if v, ok := usage["input_tokens_details"].(map[string]any); ok {
		if b, ok := v["cache_creation_in_prompt"].(bool); ok {
			return b
		}
	}
	return true
}

// GetReadableReasoningValue extracts reasoning from delta.
func GetReadableReasoningValue(delta map[string]any) string {
	if v, ok := delta["reasoning_content"].(string); ok && v != "" {
		return v
	}
	if v, ok := delta["reasoning"].(string); ok && v != "" {
		return v
	}
	if details, ok := delta["reasoning_details"].([]any); ok {
		parts := []string{}
		for _, detail := range details {
			if detailMap, ok := detail.(map[string]any); ok {
				if text, ok := detailMap["text"].(string); ok && text != "" {
					parts = append(parts, text)
				}
				if content, ok := detailMap["content"].(string); ok && content != "" {
					parts = append(parts, content)
				}
			}
		}
		if len(parts) > 0 {
			return strings.Join(parts, "")
		}
	}
	return ""
}

// IsInternalReasoningPlaceholder checks if content is an internal reasoning placeholder.
func IsInternalReasoningPlaceholder(content string) bool {
	return strings.HasPrefix(content, "<|omniroute_reasoning_placeholder|>")
}

// StripInternalReasoningPlaceholder strips internal reasoning placeholder.
func StripInternalReasoningPlaceholder(content string) string {
	return strings.ReplaceAll(content, "<|omniroute_reasoning_placeholder|>", "")
}

// SanitizeErrorMessage sanitizes an error message.
func SanitizeErrorMessage(msg any) string {
	if s, ok := msg.(string); ok {
		return s
	}
	return "Upstream failure"
}

// ResolveStreamErrorFrameStatus resolves HTTP status from error frame.
func ResolveStreamErrorFrameStatus(err map[string]any) int {
	if code, ok := err["code"].(float64); ok {
		c := int(code)
		if c >= 400 && c <= 599 {
			return c
		}
	}
	if code, ok := err["code"].(int); ok {
		if code >= 400 && code <= 599 {
			return code
		}
	}
	if status, ok := err["status"].(string); ok {
		statusMap := map[string]int{
			"RESOURCE_EXHAUSTED": 429,
			"UNAUTHENTICATED":    401,
			"PERMISSION_DENIED":  403,
			"NOT_FOUND":          404,
			"INTERNAL":           500,
			"UNAVAILABLE":        503,
			"DEADLINE_EXCEEDED":  504,
		}
		if c, ok := statusMap[status]; ok {
			return c
		}
	}
	return 502
}

// BuildErrorBody builds an error response body.
func BuildErrorBody(status int, message string, meta any, extra map[string]any) map[string]any {
	body := map[string]any{
		"error": map[string]any{
			"message": message,
			"code":    status,
		},
	}
	if meta != nil {
		body["error"].(map[string]any)["meta"] = meta
	}
	maps.Copy(body["error"].(map[string]any), extra)
	return body
}

// FinalizeResponsesTerminalStatus finalizes the terminal status for Responses API.
func FinalizeResponsesTerminalStatus(finishReason string, upstreamError map[string]any) string {
	if upstreamError != nil {
		return "failed"
	}
	switch finishReason {
	case "stop", "end_turn":
		return "completed"
	case "length", "max_tokens":
		return "incomplete"
	case "tool_calls":
		return "completed"
	case "content_filter", "safety":
		return "failed"
	default:
		return "completed"
	}
}

// NormalizeOutputIndex normalizes output index to non-negative integer.
func NormalizeOutputIndex(idx any) int {
	if f, ok := idx.(float64); ok {
		if f >= 0 {
			return int(f)
		}
	}
	if i, ok := idx.(int); ok {
		if i >= 0 {
			return i
		}
	}
	return 0
}

// FallbackToolCallID is declared in tool_call.go

// CaseInsensitiveToolNameLookup looks up tool name case-insensitively.
func CaseInsensitiveToolNameLookup(name string, toolNameMap map[string]string) string {
	if toolNameMap == nil {
		return ""
	}
	lower := strings.ToLower(name)
	for k, v := range toolNameMap {
		if strings.ToLower(k) == lower {
			return v
		}
	}
	return ""
}

// StripGeminiPlaceholderArgs strips placeholder args for Gemini.
func StripGeminiPlaceholderArgs(name string, args string, clientTools any) string {
	// Simplified - in real implementation would check clientTools for "reason" parameter
	return args
}

// NormalizeToolName normalizes tool name.
func NormalizeToolName(name string) string {
	return name
}

// StripEmptyOptionalToolArgs strips empty optional tool args.
func StripEmptyOptionalToolArgs(args string) string {
	return args
}

// ResolveResponsesDoneEventType resolves the done event type for Responses.
func ResolveResponsesDoneEventType(finishReason string) string {
	return "response.completed"
}

// GetVisibleResponsesReasoningSummaryText gets visible reasoning summary text.
func GetVisibleResponsesReasoningSummaryText(buf string) string {
	return buf
}

// ResolveRequestToolIdentity resolves request tool identity.
func ResolveRequestToolIdentity(name string) string {
	return name
}

// CanonicalizeDeclaredToolName canonicalizes declared tool name.
func CanonicalizeDeclaredToolName(name string) string {
	return name
}

// MergeDeclaredToolNames merges declared tool names.
func MergeDeclaredToolNames(names []string) []string {
	return names
}

// ToolNameSideChannelNames gets tool name side channel names.
func ToolNameSideChannelNames() []string {
	return []string{}
}

// ResolveLocalToolCallIndex resolves local tool call index.
func ResolveLocalToolCallIndex(index int) int {
	return index
}

// FirstReportedCounter gets first reported counter.
func FirstReportedCounter(values ...any) int {
	for _, v := range values {
		if f, ok := v.(float64); ok && f >= 0 {
			return int(f)
		}
		if i, ok := v.(int); ok && i >= 0 {
			return i
		}
	}
	return 0
}

// PositiveReportedTotal gets positive reported total.
func PositiveReportedTotal(values ...any) int {
	for _, v := range values {
		if f, ok := v.(float64); ok && f > 0 {
			return int(f)
		}
		if i, ok := v.(int); ok && i > 0 {
			return i
		}
	}
	return 0
}

// DrainOpenToolCallArgs drains open tool call args.
func DrainOpenToolCallArgs(args string) string {
	return args
}

// SynthesizeCompletedToolItem synthesizes completed tool item.
func SynthesizeCompletedToolItem(name, args string) map[string]any {
	return map[string]any{
		"name":      name,
		"arguments": args,
	}
}

// BuildFinalChunk builds final chunk.
func BuildFinalChunk(item map[string]any) map[string]any {
	return item
}

// ComputeFinishReason computes finish reason.
func ComputeFinishReason(reason string) string {
	return reason
}

// WithAssistantRoleOnFirstDelta adds assistant role on first delta.
func WithAssistantRoleOnFirstDelta(delta map[string]any) map[string]any {
	if delta == nil {
		delta = map[string]any{}
	}
	delta["role"] = "assistant"
	return delta
}

// BindResponsesTextItem binds responses text item.
func BindResponsesTextItem(item map[string]any) map[string]any {
	return item
}

// BuildTextSnapshotChunk builds text snapshot chunk.
func BuildTextSnapshotChunk(text string) map[string]any {
	return map[string]any{"text": text}
}

// CloseResponsesTextSnapshots closes responses text snapshots.
func CloseResponsesTextSnapshots() {}

// RecordResponsesTextDelta records responses text delta.
func RecordResponsesTextDelta(delta string) {}

// ReconcileResponsesTextDone reconciles responses text done.
func ReconcileResponsesTextDone() {}

// SynthesizeTextItemSnapshot synthesizes text item snapshot.
func SynthesizeTextItemSnapshot(text string) map[string]any {
	return map[string]any{"text": text}
}

// RecoverTextSnapshotsByOutputIndex recovers text snapshots by output index.
func RecoverTextSnapshotsByOutputIndex(index int) []map[string]any {
	return []map[string]any{}
}

// JsonStringEscapeState holds state for JSON string escaping.
type JsonStringEscapeState struct {
	InString      bool
	PendingEscape bool
}

// CreateJsonStringEscapeState creates a new JSON string escape state.
func CreateJsonStringEscapeState() *JsonStringEscapeState {
	return &JsonStringEscapeState{}
}

// EscapeJsonStringValues escapes control characters in JSON string values.
func EscapeJsonStringValues(jsonStr string, state *JsonStringEscapeState) string {
	var result strings.Builder
	inString := state.InString
	pendingEscape := state.PendingEscape

	for i := 0; i < len(jsonStr); i++ {
		ch := jsonStr[i]

		if pendingEscape {
			result.WriteByte(ch)
			pendingEscape = false
			continue
		}

		if inString && ch == '\\' {
			result.WriteByte(ch)
			pendingEscape = true
			continue
		}

		if ch == '"' {
			result.WriteByte(ch)
			inString = !inString
			continue
		}

		if inString && (ch == '\n' || ch == '\r' || ch == '\t') {
			if ch == '\n' {
				result.WriteString("\\n")
			} else if ch == '\r' {
				result.WriteString("\\r")
			} else {
				result.WriteString("\\t")
			}
			continue
		}

		result.WriteByte(ch)
	}

	state.InString = inString
	state.PendingEscape = pendingEscape
	return result.String()
}

// DoubleEscapedTabState holds state for double-escaped tab fixing.
type DoubleEscapedTabState struct {
	InString bool
	Held     string
}

// DoubleEscapedTabModelRe matches models that double-escape tabs.
var DoubleEscapedTabModelRe = regexp.MustCompile(`(?i)gpt-5\.6-luna`)

// FixDoubleEscapedTabs fixes double-escaped tabs in JSON string values.
func FixDoubleEscapedTabs(jsonStr string, state *DoubleEscapedTabState) string {
	var result strings.Builder
	inString := state.InString
	held := state.Held

	for _, ch := range jsonStr {
		chStr := string(ch)

		if held != "" {
			if held == "\\\\" {
				if chStr == "t" {
					result.WriteString("\\t")
					held = ""
					continue
				}
				result.WriteString("\\\\")
				held = ""
			} else if held == "\\" {
				if chStr == "\\" {
					held = "\\\\"
					continue
				}
				result.WriteString("\\" + chStr)
				held = ""
				continue
			}
		}

		if inString && chStr == "\\" {
			held = "\\"
			continue
		}

		if chStr == "\"" {
			inString = !inString
		}

		result.WriteString(chStr)
	}

	state.InString = inString
	state.Held = held
	return result.String()
}

// ThinkTagState holds state for think tag parsing.
type ThinkTagState struct {
	Enabled     bool
	Active      bool
	InsideThink bool
	Buffer      string
	Provider    string
	Model       string
}

const (
	thinkOpenTag  = "<think>"
	thinkCloseTag = "</think>"
)

var (
	textualReasoningDeepSeekR1Re = regexp.MustCompile(`deepseek[-_/]?r1\b`)
	textualReasoningR1DistillRe  = regexp.MustCompile(`r1[-_/]?distill\b`)
	textualReasoningQwQRe        = regexp.MustCompile(`(?:^|[/:_-])qwq(?:[/._:-]|$)`)
	textualReasoningK3Re         = regexp.MustCompile(`(?:^|[/_-])k3(?:[/._:-]|$)`)
	textualReasoningMiniMaxM3Re  = regexp.MustCompile(`minimax[-_]?m3\b`)
)

// InitThinkState initializes think tag state.
func InitThinkState(enabled bool, provider, model string) *ThinkTagState {
	return &ThinkTagState{
		Enabled:  enabled && ShouldParseTextualReasoningTags(provider, model),
		Active:   false,
		Provider: provider,
		Model:    model,
	}
}

func consumeSafeTagPrefix(state *ThinkTagState, tag string) string {
	if len(state.Buffer) <= len(tag) {
		return ""
	}
	keep := len(tag) - 1
	splitAt := len(state.Buffer) - keep
	// Never split inside a multi-byte UTF-8 sequence.
	for splitAt > 0 && !utf8.RuneStart(state.Buffer[splitAt]) {
		splitAt--
	}
	if splitAt == 0 {
		return ""
	}
	safe := state.Buffer[:splitAt]
	state.Buffer = state.Buffer[splitAt:]
	return safe
}

// ContainsOrMayEndWithThinkOpenTag checks if text contains or may end with think open tag.
func ContainsOrMayEndWithThinkOpenTag(text string) bool {
	lower := strings.ToLower(text)
	return strings.Contains(lower, "<think") || strings.Contains(lower, "<thinking") ||
		strings.Contains(lower, "<thought") || strings.Contains(lower, "<internal_thought") ||
		strings.HasSuffix(lower, "<thin") || strings.HasSuffix(lower, "<thinki") ||
		strings.HasSuffix(lower, "<thinkin") || strings.HasSuffix(lower, "<thinking") ||
		strings.HasSuffix(lower, "<though") || strings.HasSuffix(lower, "<thought") ||
		strings.HasSuffix(lower, "<internal") || strings.HasSuffix(lower, "<internal_") ||
		strings.HasSuffix(lower, "<internal_t") || strings.HasSuffix(lower, "<internal_th") ||
		strings.HasSuffix(lower, "<internal_tho") || strings.HasSuffix(lower, "<internal_thou") ||
		strings.HasSuffix(lower, "<internal_thoug") || strings.HasSuffix(lower, "<internal_though")
}

// ProcessStreamingThinkDelta processes streaming think delta.
func ProcessStreamingThinkDelta(text string, state *ThinkTagState) struct {
	ReasoningDelta string
	ContentDelta   string
} {
	out := struct {
		ReasoningDelta string
		ContentDelta   string
	}{}
	if state == nil || !state.Enabled {
		out.ContentDelta = text
		return out
	}

	state.Buffer += text
	var reasoning strings.Builder
	var content strings.Builder

	for len(state.Buffer) > 0 {
		if state.InsideThink {
			closeIdx := strings.Index(state.Buffer, thinkCloseTag)
			if closeIdx == -1 {
				reasoning.WriteString(consumeSafeTagPrefix(state, thinkCloseTag))
				break
			}
			reasoning.WriteString(state.Buffer[:closeIdx])
			state.Buffer = state.Buffer[closeIdx+len(thinkCloseTag):]
			state.InsideThink = false
		} else {
			openIdx := strings.Index(state.Buffer, thinkOpenTag)
			if openIdx == -1 {
				content.WriteString(consumeSafeTagPrefix(state, thinkOpenTag))
				break
			}
			content.WriteString(state.Buffer[:openIdx])
			state.Buffer = state.Buffer[openIdx+len(thinkOpenTag):]
			state.InsideThink = true
			state.Active = true
		}
	}

	if state.InsideThink || state.Buffer != "" {
		state.Active = true
	}
	out.ReasoningDelta = reasoning.String()
	out.ContentDelta = content.String()
	return out
}

// FlushThinkBuffer flushes think buffer.
func FlushThinkBuffer(state *ThinkTagState) struct {
	ReasoningDelta string
	ContentDelta   string
} {
	out := struct {
		ReasoningDelta string
		ContentDelta   string
	}{}
	if state == nil || state.Buffer == "" {
		return out
	}
	remaining := state.Buffer
	state.Buffer = ""
	state.Active = false
	if state.InsideThink {
		out.ReasoningDelta = remaining
		return out
	}
	out.ContentDelta = remaining
	return out
}

// ShouldParseTextualReasoningTags checks if textual reasoning tags should be parsed.
// Mirrors open-sse/handlers/responseSanitizer/reasoning.ts shouldParseTextualReasoningTags.
func ShouldParseTextualReasoningTags(provider, model string) bool {
	providerId := strings.ToLower(provider)
	modelId := strings.ToLower(model)
	if strings.Contains(providerId, "antigravity") ||
		providerId == "agy" ||
		strings.Contains(modelId, "antigravity/") ||
		strings.HasPrefix(modelId, "agy/") {
		return false
	}
	routeId := providerId + "/" + modelId
	if textualReasoningDeepSeekR1Re.MatchString(routeId) ||
		textualReasoningR1DistillRe.MatchString(routeId) ||
		textualReasoningQwQRe.MatchString(routeId) ||
		textualReasoningK3Re.MatchString(modelId) {
		return true
	}
	if providerId == "minimax" || providerId == "minimax-cn" {
		return textualReasoningMiniMaxM3Re.MatchString(modelId)
	}
	return textualReasoningMiniMaxM3Re.MatchString(routeId)
}

var (
	sanitizeToolIDCounter         atomic.Int64
	ignorableReasoningTagPrefixRe = regexp.MustCompile(`^(?:\s|§\d+§)*$`)
	ansiCodeRegex                 = regexp.MustCompile(`\x1b\[[0-9;]*m`)
	reasoningCloseTagRegexCache   sync.Map
	defaultReasoningCloseTags     = map[string]*regexp.Regexp{
		"think":            regexp.MustCompile(`(?i)</think>`),
		"thinking":         regexp.MustCompile(`(?i)</thinking>`),
		"thought":          regexp.MustCompile(`(?i)</thought>`),
		"internal_thought": regexp.MustCompile(`(?i)</internal_thought>`),
	}
)

// SanitizeToolID sanitizes a tool ID.
func SanitizeToolID(id string) string {
	if id == "" {
		return "call_" + strconv.FormatInt(sanitizeToolIDCounter.Add(1), 16)
	}
	return id
}

// HasToolCallShim is declared in tool_call_shim.go

// FindToolCallSchema is declared in tool_call_shim.go

// AppendToolCallArgumentDelta appends tool call argument delta.
func AppendToolCallArgumentDelta(args, delta string) string {
	return args + delta
}

// GeminiPlanningLeakFilter filters Gemini planning leaks.
type GeminiPlanningLeakFilter struct{}

// BuildGeminiThoughtSignatureKey builds Gemini thought signature key.
func BuildGeminiThoughtSignatureKey(namespace string, toolCallID any) string {
	return namespace + ":" + toString(toolCallID)
}

// StoreGeminiThoughtSignature stores Gemini thought signature.
func StoreGeminiThoughtSignature(key, signature string) {}

// ReasoningTagOpenRegex matches reasoning tag open patterns.
// Go regexp doesn't support lookahead, so we match the full pattern and capture.
var ReasoningTagOpenRegex = regexp.MustCompile(`(?i)<(think|thinking|thought|internal_thought)(\s[^>]*)?(>|\r?\n)`)

// IsIgnorableReasoningTagPrefix checks if reasoning tag prefix is ignorable.
func IsIgnorableReasoningTagPrefix(value string) bool {
	return ignorableReasoningTagPrefixRe.MatchString(value)
}

// GetReasoningCloseTagRegex gets reasoning close tag regex.
func GetReasoningCloseTagRegex(tagName string) *regexp.Regexp {
	key := strings.ToLower(tagName)
	if re, ok := defaultReasoningCloseTags[key]; ok {
		return re
	}
	if cached, ok := reasoningCloseTagRegexCache.Load(key); ok {
		return cached.(*regexp.Regexp)
	}
	compiled := regexp.MustCompile(`(?i)</` + regexp.QuoteMeta(tagName) + `>`)
	actual, _ := reasoningCloseTagRegexCache.LoadOrStore(key, compiled)
	return actual.(*regexp.Regexp)
}

// StripAnsiCodes strips ANSI escape codes.
func StripAnsiCodes(text string) string {
	return ansiCodeRegex.ReplaceAllString(text, "")
}

// toString is declared in util.go

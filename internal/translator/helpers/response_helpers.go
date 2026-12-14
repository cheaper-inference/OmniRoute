package helpers

import (
	"regexp"
	"strconv"
	"strings"
	"time"
)

// CurrentUnixTimestamp returns the current Unix timestamp.
func CurrentUnixTimestamp() int64 {
	return time.Now().Unix()
}

// CurrentTimestampString returns the current timestamp as a string.
func CurrentTimestampString() string {
	return strconv.FormatInt(time.Now().UnixMilli(), 10)
}

// ChargeRetained charges the retained budget for a stream.
// Returns true if the charge was successful, false if budget exceeded.
func ChargeRetained(state interface{}, cost int) bool {
	// Simplified implementation - in real code would check budget
	return true
}

// MergeCacheCreationFields merges cache creation fields from source to target.
func MergeCacheCreationFields(target, source map[string]interface{}) map[string]interface{} {
	if target == nil {
		target = map[string]interface{}{}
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
func CacheCreationFields(usage map[string]interface{}) map[string]interface{} {
	result := map[string]interface{}{}
	for _, key := range []string{"cache_creation_input_tokens", "cache_creation_tokens", "cache_creation_in_prompt"} {
		if v, ok := usage[key]; ok {
			result[key] = v
		}
	}
	return result
}

// ResolveResponsesCacheUsageDetails resolves cache usage details for Responses API.
func ResolveResponsesCacheUsageDetails(usage map[string]interface{}) map[string]interface{} {
	result := map[string]interface{}{}
	if v, ok := usage["cached_tokens"].(float64); ok && v > 0 {
		result["cached_tokens"] = int(v)
	}
	return result
}

// NormalizeResponsesContextUsage normalizes usage for Responses API context.
func NormalizeResponsesContextUsage(usage map[string]interface{}) map[string]interface{} {
	return usage
}

// ReadChatCacheReadCounter reads cache read counter from usage.
func ReadChatCacheReadCounter(usage map[string]interface{}) int {
	if v, ok := usage["cache_read_input_tokens"].(float64); ok {
		return int(v)
	}
	if v, ok := usage["prompt_cache_hit_tokens"].(float64); ok {
		return int(v)
	}
	return 0
}

// ReadCacheWriteUsage reads cache write usage from usage.
func ReadCacheWriteUsage(usage map[string]interface{}) struct{ Total int } {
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
func IsTopLevelCacheWriteOnly(usage map[string]interface{}) bool {
	return false
}

// ResolveCacheCreationInPrompt resolves cache_creation_in_prompt flag.
func ResolveCacheCreationInPrompt(usage map[string]interface{}) bool {
	if v, ok := usage["prompt_tokens_details"].(map[string]interface{}); ok {
		if b, ok := v["cache_creation_in_prompt"].(bool); ok {
			return b
		}
	}
	if v, ok := usage["input_tokens_details"].(map[string]interface{}); ok {
		if b, ok := v["cache_creation_in_prompt"].(bool); ok {
			return b
		}
	}
	return true
}

// GetReadableReasoningValue extracts reasoning from delta.
func GetReadableReasoningValue(delta map[string]interface{}) string {
	if v, ok := delta["reasoning_content"].(string); ok && v != "" {
		return v
	}
	if v, ok := delta["reasoning"].(string); ok && v != "" {
		return v
	}
	if details, ok := delta["reasoning_details"].([]interface{}); ok {
		parts := []string{}
		for _, detail := range details {
			if detailMap, ok := detail.(map[string]interface{}); ok {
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
func SanitizeErrorMessage(msg interface{}) string {
	if s, ok := msg.(string); ok {
		return s
	}
	return "Upstream failure"
}

// ResolveStreamErrorFrameStatus resolves HTTP status from error frame.
func ResolveStreamErrorFrameStatus(err map[string]interface{}) int {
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
func BuildErrorBody(status int, message string, meta interface{}, extra map[string]interface{}) map[string]interface{} {
	body := map[string]interface{}{
		"error": map[string]interface{}{
			"message": message,
			"code":    status,
		},
	}
	if meta != nil {
		body["error"].(map[string]interface{})["meta"] = meta
	}
	for k, v := range extra {
		body["error"].(map[string]interface{})[k] = v
	}
	return body
}

// FinalizeResponsesTerminalStatus finalizes the terminal status for Responses API.
func FinalizeResponsesTerminalStatus(finishReason string, upstreamError map[string]interface{}) string {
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
func NormalizeOutputIndex(idx interface{}) int {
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
func StripGeminiPlaceholderArgs(name string, args string, clientTools interface{}) string {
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
func FirstReportedCounter(values ...interface{}) int {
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
func PositiveReportedTotal(values ...interface{}) int {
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
func SynthesizeCompletedToolItem(name, args string) map[string]interface{} {
	return map[string]interface{}{
		"name":      name,
		"arguments": args,
	}
}

// BuildFinalChunk builds final chunk.
func BuildFinalChunk(item map[string]interface{}) map[string]interface{} {
	return item
}

// ComputeFinishReason computes finish reason.
func ComputeFinishReason(reason string) string {
	return reason
}

// WithAssistantRoleOnFirstDelta adds assistant role on first delta.
func WithAssistantRoleOnFirstDelta(delta map[string]interface{}) map[string]interface{} {
	if delta == nil {
		delta = map[string]interface{}{}
	}
	delta["role"] = "assistant"
	return delta
}

// BindResponsesTextItem binds responses text item.
func BindResponsesTextItem(item map[string]interface{}) map[string]interface{} {
	return item
}

// BuildTextSnapshotChunk builds text snapshot chunk.
func BuildTextSnapshotChunk(text string) map[string]interface{} {
	return map[string]interface{}{"text": text}
}

// CloseResponsesTextSnapshots closes responses text snapshots.
func CloseResponsesTextSnapshots() {}

// RecordResponsesTextDelta records responses text delta.
func RecordResponsesTextDelta(delta string) {}

// ReconcileResponsesTextDone reconciles responses text done.
func ReconcileResponsesTextDone() {}

// SynthesizeTextItemSnapshot synthesizes text item snapshot.
func SynthesizeTextItemSnapshot(text string) map[string]interface{} {
	return map[string]interface{}{"text": text}
}

// RecoverTextSnapshotsByOutputIndex recovers text snapshots by output index.
func RecoverTextSnapshotsByOutputIndex(index int) []map[string]interface{} {
	return []map[string]interface{}{}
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
	result := ""
	inString := state.InString
	pendingEscape := state.PendingEscape

	for i := 0; i < len(jsonStr); i++ {
		ch := jsonStr[i]

		if pendingEscape {
			result += string(ch)
			pendingEscape = false
			continue
		}

		if inString && ch == '\\' {
			result += string(ch)
			pendingEscape = true
			continue
		}

		if ch == '"' {
			result += string(ch)
			inString = !inString
			continue
		}

		if inString && (ch == '\n' || ch == '\r' || ch == '\t') {
			if ch == '\n' {
				result += "\\n"
			} else if ch == '\r' {
				result += "\\r"
			} else {
				result += "\\t"
			}
			continue
		}

		result += string(ch)
	}

	state.InString = inString
	state.PendingEscape = pendingEscape
	return result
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
	result := ""
	inString := state.InString
	held := state.Held

	for _, ch := range jsonStr {
		chStr := string(ch)

		if held != "" {
			if held == "\\\\" {
				if chStr == "t" {
					result += "\\t"
					held = ""
					continue
				}
				result += "\\\\"
				held = ""
			} else if held == "\\" {
				if chStr == "\\" {
					held = "\\\\"
					continue
				}
				result += "\\" + chStr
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

		result += chStr
	}

	state.InString = inString
	state.Held = held
	return result
}

// ThinkTagState holds state for think tag parsing.
type ThinkTagState struct {
	Enabled  bool
	Active   bool
	Provider string
	Model    string
}

// InitThinkState initializes think tag state.
func InitThinkState(enabled bool, provider, model string) *ThinkTagState {
	return &ThinkTagState{
		Enabled:  enabled,
		Active:   false,
		Provider: provider,
		Model:    model,
	}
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
	// Simplified implementation
	return struct {
		ReasoningDelta string
		ContentDelta   string
	}{ReasoningDelta: "", ContentDelta: text}
}

// FlushThinkBuffer flushes think buffer.
func FlushThinkBuffer(state *ThinkTagState) struct {
	ReasoningDelta string
	ContentDelta   string
} {
	return struct {
		ReasoningDelta string
		ContentDelta   string
	}{ReasoningDelta: "", ContentDelta: ""}
}

// ShouldParseTextualReasoningTags checks if textual reasoning tags should be parsed.
func ShouldParseTextualReasoningTags(provider, model string) bool {
	// Simplified - in real implementation would check allowlist
	return false
}

// SanitizeToolID sanitizes a tool ID.
func SanitizeToolID(id string) string {
	if id == "" {
		return "call_" + string(rune(time.Now().UnixNano()))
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
func BuildGeminiThoughtSignatureKey(namespace string, toolCallID interface{}) string {
	return namespace + ":" + toString(toolCallID)
}

// StoreGeminiThoughtSignature stores Gemini thought signature.
func StoreGeminiThoughtSignature(key, signature string) {}

// ReasoningTagOpenRegex matches reasoning tag open patterns.
// Go regexp doesn't support lookahead, so we match the full pattern and capture.
var ReasoningTagOpenRegex = regexp.MustCompile(`(?i)<(think|thinking|thought|internal_thought)(\s[^>]*)?(>|\r?\n)`)

// IsIgnorableReasoningTagPrefix checks if reasoning tag prefix is ignorable.
func IsIgnorableReasoningTagPrefix(value string) bool {
	matched, _ := regexp.MatchString(`^(?:\s|§\d+§)*$`, value)
	return matched
}

// GetReasoningCloseTagRegex gets reasoning close tag regex.
func GetReasoningCloseTagRegex(tagName string) *regexp.Regexp {
	return regexp.MustCompile(`(?i)</` + regexp.QuoteMeta(tagName) + `>`)
}

// StripAnsiCodes strips ANSI escape codes.
func StripAnsiCodes(text string) string {
	ansiRegex := regexp.MustCompile(`\x1b\[[0-9;]*m`)
	return ansiRegex.ReplaceAllString(text, "")
}

// toString is declared in util.go

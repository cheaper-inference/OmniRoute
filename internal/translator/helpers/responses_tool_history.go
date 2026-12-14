package helpers

import (
	"encoding/json"
	"os"
	"regexp"
	"strings"
)

// JsonRecord represents a generic JSON object.
type JsonRecord map[string]interface{}

const (
	toolCallTypeFunctionCall     = "function_call"
	toolCallTypeCustomToolCall   = "custom_tool_call"
	toolOutputTypeFunctionCall   = "function_call_output"
	toolOutputTypeCustomToolCall = "custom_tool_call_output"
)

var callTypes = map[string]bool{
	toolCallTypeFunctionCall:   true,
	toolCallTypeCustomToolCall: true,
}

var outputTypes = map[string]bool{
	toolOutputTypeFunctionCall:   true,
	toolOutputTypeCustomToolCall: true,
}

// isStrictResponsesToolHistoryEnabled checks if strict Responses tool history validation is enabled.
// Kept in sync with open-sse/translator/helpers/responsesToolHistory.ts isStrictResponsesToolHistoryEnabled.
func IsStrictResponsesToolHistoryEnabled() bool {
	raw := strings.TrimSpace(strings.ToLower(os.Getenv("OMNIROUTE_RESPONSES_STRICT_TOOL_HISTORY")))
	return raw == "true" || raw == "1"
}

// requireResponsesCallId validates an opaque call ID without rewriting its ownership bytes.
// Kept in sync with open-sse/translator/helpers/responsesToolHistory.ts requireResponsesCallId.
func RequireResponsesCallId(value interface{}) (string, error) {
	s, ok := value.(string)
	if !ok {
		return "", &ToolHistoryError{Message: "Tool history item requires a valid non-blank call_id of at most 64 characters without controls", ErrorType: "invalid_tool_call_output"}
	}
	if strings.TrimSpace(s) == "" || len(s) > 64 || controlCharRegex.MatchString(s) {
		return "", &ToolHistoryError{Message: "Tool history item requires a valid non-blank call_id of at most 64 characters without controls", ErrorType: "invalid_tool_call_output"}
	}
	return s, nil
}

var controlCharRegex = regexp.MustCompile(`[\x00-\x1f\x7f]`)

// expectedOutputType returns the output item type required by the supplied tool call type.
// Kept in sync with open-sse/translator/helpers/responsesToolHistory.ts expectedOutputType.
func expectedOutputType(callType string) string {
	if callType == toolCallTypeCustomToolCall {
		return toolOutputTypeCustomToolCall
	}
	return toolOutputTypeFunctionCall
}

// asToolItem returns a tool call or tool output item, or nil for any other item.
// Kept in sync with open-sse/translator/helpers/responsesToolHistory.ts asToolItem.
func asToolItem(value interface{}) (JsonRecord, bool) {
	if value == nil {
		return nil, false
	}
	m, ok := value.(map[string]interface{})
	if !ok {
		return nil, false
	}
	if arr, ok := value.([]interface{}); ok {
		_ = arr
		return nil, false
	}
	t, ok := m["type"].(string)
	if !ok {
		return nil, false
	}
	if !callTypes[t] && !outputTypes[t] {
		return nil, false
	}
	return m, true
}

// ToolHistoryError represents an error in tool history validation.
type ToolHistoryError struct {
	Message   string
	ErrorType string
}

func (e *ToolHistoryError) Error() string {
	return e.Message
}

// ToolItem represents an indexed tool call or output.
type ToolItem struct {
	Index int
	Type  string
}

// collectToolItems indexes the tool calls and tool outputs of a Responses input by call_id.
// Kept in sync with open-sse/translator/helpers/responsesToolHistory.ts collectToolItems.
func collectToolItems(input []interface{}) (calls map[string]ToolItem, outputs map[string]ToolItem, err error) {
	calls = make(map[string]ToolItem)
	outputs = make(map[string]ToolItem)

	for index, value := range input {
		item, ok := asToolItem(value)
		if !ok {
			continue
		}

		callId, err := RequireResponsesCallId(item["call_id"])
		if err != nil {
			return nil, nil, err
		}

		if callTypes[item["type"].(string)] {
			if _, exists := calls[callId]; exists {
				return nil, nil, &ToolHistoryError{Message: "Duplicate tool call_id in Responses input", ErrorType: "invalid_tool_call_output"}
			}
			if item["type"] == toolCallTypeFunctionCall {
				// Coerce historical tool call arguments
				if err := CoerceHistoricalToolCallArguments(item["arguments"], ""); err != nil {
					return nil, nil, err
				}
			}
			calls[callId] = ToolItem{Index: index, Type: item["type"].(string)}
		} else {
			if _, exists := outputs[callId]; exists {
				return nil, nil, &ToolHistoryError{Message: "Duplicate tool output call_id in Responses input", ErrorType: "invalid_tool_call_output"}
			}
			outputs[callId] = ToolItem{Index: index, Type: item["type"].(string)}
		}
	}
	return calls, outputs, nil
}

// requireOutputsMatchCalls validates that every output matches a local call.
// Kept in sync with open-sse/translator/helpers/responsesToolHistory.ts requireOutputsMatchCalls.
func requireOutputsMatchCalls(calls, outputs map[string]ToolItem, hasPreviousResponse bool) error {
	for callId, output := range outputs {
		call, ok := calls[callId]
		if !ok {
			if !hasPreviousResponse {
				return &ToolHistoryError{Message: "Tool output does not match a local tool call", ErrorType: "invalid_tool_call_output"}
			}
			continue
		}
		if output.Type != expectedOutputType(call.Type) {
			return &ToolHistoryError{Message: "Tool output does not match the tool call type", ErrorType: "invalid_tool_call_output"}
		}
		if output.Index < call.Index {
			return &ToolHistoryError{Message: "Tool output must follow its local tool call", ErrorType: "invalid_tool_call_output"}
		}
	}
	return nil
}

// ValidateResponsesToolHistory validates a Responses input history.
// Kept in sync with open-sse/translator/helpers/responsesToolHistory.ts validateResponsesToolHistory.
func ValidateResponsesToolHistory(body map[string]interface{}) error {
	input, ok := body["input"].([]interface{})
	if !ok {
		return nil
	}

	calls, outputs, err := collectToolItems(input)
	if err != nil {
		return err
	}

	hasPreviousResponse := false
	if prev, ok := body["previous_response_id"].(string); ok {
		hasPreviousResponse = strings.TrimSpace(prev) != ""
	}

	if err := requireOutputsMatchCalls(calls, outputs, hasPreviousResponse); err != nil {
		return err
	}

	for callId := range calls {
		if _, ok := outputs[callId]; !ok {
			return &ToolHistoryError{Message: "Historical tool call is missing its output", ErrorType: "invalid_tool_call_output"}
		}
	}
	return nil
}

// EnforceResponsesToolHistory applies the validator when strict mode is on.
// Kept in sync with open-sse/translator/helpers/responsesToolHistory.ts enforceResponsesToolHistory.
func EnforceResponsesToolHistory(body map[string]interface{}) {
	if IsStrictResponsesToolHistoryEnabled() {
		_ = ValidateResponsesToolHistory(body)
	}
}

// CoerceHistoricalToolCallArguments coerces historical tool call arguments.
// Kept in sync with open-sse/translator/helpers/toolArguments.ts coerceHistoricalToolCallArguments.
func CoerceHistoricalToolCallArguments(args interface{}, callId string) error {
	if args == nil {
		return nil
	}
	if s, ok := args.(string); ok {
		if strings.TrimSpace(s) == "" {
			return nil
		}
		var parsed interface{}
		if err := json.Unmarshal([]byte(s), &parsed); err != nil {
			return &ToolHistoryError{Message: "Failed to parse tool call arguments", ErrorType: "invalid_tool_call_output"}
		}
	}
	return nil
}

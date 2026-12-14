package helpers

import (
	"strings"
)

// ClaudeHelper provides functions for preparing requests for Claude format.
// Kept in sync with open-sse/translator/helpers/claudeHelper.ts

const (
	// DefaultThinkingClaudeSignature is the default thinking signature for Claude.
	DefaultThinkingClaudeSignature = "default_thinking_signature"
)

// ClaudeContentBlock represents a content block in a Claude message.
type ClaudeContentBlock map[string]interface{}

// ClaudeMessage represents a message in a Claude request.
type ClaudeMessage map[string]interface{}

// ClaudeRequestBody represents a Claude request body.
type ClaudeRequestBody map[string]interface{}

const (
	claudeToolChoiceRequired = "any"
)

// isReplayableValue checks if a value is a valid replayable thinking value.
func isReplayableValue(value interface{}) bool {
	s, ok := value.(string)
	return ok && len(s) > 0 && s != DefaultThinkingClaudeSignature
}

// isThinkingLike checks if a block is a thinking or redacted_thinking block.
func isThinkingLike(block interface{}) bool {
	if blockMap, ok := block.(map[string]interface{}); ok {
		if t, ok := blockMap["type"].(string); ok {
			return t == "thinking" || t == "redacted_thinking"
		}
	}
	return false
}

// isUnsignedAnthropicThinking checks if a thinking block is unsigned (not issued by Anthropic).
func isUnsignedAnthropicThinking(block interface{}, historical bool) bool {
	blockMap, ok := block.(map[string]interface{})
	if !ok {
		return false
	}
	if blockMap["type"] == "redacted_thinking" {
		return !isReplayableValue(blockMap["data"])
	}
	if blockMap["type"] != "thinking" {
		return false
	}
	if !isReplayableValue(blockMap["signature"]) {
		return true
	}
	// Historical signed-empty thinking (relayed by non-Anthropic legs).
	if historical && blockMap["thinking"] == nil {
		return true
	}
	return false
}

// lastAssistantIndex finds the last assistant message index.
func lastAssistantIndex(messages []interface{}) int {
	for k := len(messages) - 1; k >= 0; k-- {
		if msg, ok := messages[k].(map[string]interface{}); ok {
			if role, ok := msg["role"].(string); ok && role == "assistant" {
				return k
			}
		}
	}
	return -1
}

// dropClearThinkingEdits removes clear_thinking edits from context_management.
func dropClearThinkingEdits(body ClaudeRequestBody) {
	cm, ok := body["context_management"].(map[string]interface{})
	if !ok {
		return
	}
	edits, ok := cm["edits"].([]interface{})
	if !ok {
		return
	}
	filtered := make([]interface{}, 0, len(edits))
	for _, e := range edits {
		if editMap, ok := e.(map[string]interface{}); ok {
			if editType, ok := editMap["type"].(string); ok && strings.HasPrefix(editType, "clear_thinking") {
				continue
			}
		}
		filtered = append(filtered, e)
	}
	if len(filtered) > 0 {
		cm["edits"] = filtered
		body["context_management"] = cm
	} else {
		delete(body, "context_management")
	}
}

// DisableManualThinkingWithoutFinalBlock disables manual thinking if the final assistant turn has no thinking block.
func DisableManualThinkingWithoutFinalBlock(body ClaudeRequestBody) {
	messages, ok := body["messages"].([]interface{})
	if !ok || body["thinking"] == nil {
		return
	}
	thinking, ok := body["thinking"].(map[string]interface{})
	if !ok || thinking["type"] != "enabled" {
		return
	}
	if len(messages) == 0 {
		return
	}
	if lastMsg, ok := messages[len(messages)-1].(map[string]interface{}); ok {
		if role, ok := lastMsg["role"].(string); ok && role != "user" {
			return
		}
	}
	latest := lastAssistantIndex(messages)
	if latest < 0 {
		return
	}
	msg, ok := messages[latest].(map[string]interface{})
	if !ok {
		return
	}
	content, ok := msg["content"].([]interface{})
	if !ok {
		return
	}
	hasToolUse := false
	for _, block := range content {
		if blockMap, ok := block.(map[string]interface{}); ok {
			if t, ok := blockMap["type"].(string); ok && t == "tool_use" {
				hasToolUse = true
				break
			}
		}
	}
	if !hasToolUse {
		return
	}
	hasThinking := false
	for _, block := range content {
		if isThinkingLike(block) {
			hasThinking = true
			break
		}
	}
	if !hasThinking {
		delete(body, "thinking")
		dropClearThinkingEdits(body)
	}
}

// dropAssistantThinking drops thinking blocks from assistant messages based on a predicate.
func dropAssistantThinking(body ClaudeRequestBody, shouldDrop func(interface{}, bool) bool) bool {
	messages, ok := body["messages"].([]interface{})
	if !ok {
		return false
	}
	latest := lastAssistantIndex(messages)
	changed := false
	for k := len(messages) - 1; k >= 0; k-- {
		msg, ok := messages[k].(map[string]interface{})
		if !ok {
			continue
		}
		if role, ok := msg["role"].(string); !ok || role != "assistant" {
			continue
		}
		content, ok := msg["content"].([]interface{})
		if !ok {
			continue
		}
		historical := k != latest
		drop := func(block interface{}) bool {
			return shouldDrop(block, historical)
		}
		hasDrop := false
		for _, block := range content {
			if drop(block) {
				hasDrop = true
				break
			}
		}
		if !hasDrop {
			continue
		}
		changed = true
		filtered := make([]interface{}, 0, len(content))
		for _, block := range content {
			if !drop(block) {
				filtered = append(filtered, block)
			}
		}
		if len(filtered) > 0 {
			msg["content"] = filtered
		} else {
			// Remove the message entirely.
			messages = append(messages[:k], messages[k+1:]...)
		}
	}
	body["messages"] = messages
	return changed
}

// DropUnsignedAnthropicThinking drops unsigned Anthropic thinking blocks.
func DropUnsignedAnthropicThinking(body ClaudeRequestBody) {
	dropAssistantThinking(body, isUnsignedAnthropicThinking)
	DisableManualThinkingWithoutFinalBlock(body)
}

// PrepareClaudeRequest prepares a request for Claude format.
// Kept in sync with open-sse/translator/helpers/claudeHelper.ts prepareClaudeRequest.
func PrepareClaudeRequest(body map[string]interface{}) map[string]interface{} {
	if body == nil {
		return body
	}

	// Create a copy to avoid mutating the input.
	result := make(map[string]interface{}, len(body))
	for k, v := range body {
		result[k] = v
	}

	messages, ok := result["messages"].([]interface{})
	if !ok {
		return result
	}

	// Process messages to convert OpenAI format to Claude format.
	newMessages := make([]interface{}, 0, len(messages))
	for _, msg := range messages {
		msgMap, ok := msg.(map[string]interface{})
		if !ok {
			continue
		}

		newMsg := make(map[string]interface{}, len(msgMap))
		for k, v := range msgMap {
			newMsg[k] = v
		}

		role, _ := newMsg["role"].(string)

		// Convert system messages to system prompt (handled separately in Claude).
		if role == "system" {
			// System messages are handled at the top level in Claude.
			// We'll collect them and set as system prompt.
			continue
		}

		// Handle tool messages - convert to tool_result blocks.
		if role == "tool" {
			toolCallID := ""
			if id, ok := newMsg["tool_call_id"].(string); ok {
				toolCallID = id
			}
			content := newMsg["content"]
			newMsg["role"] = "user"
			newMsg["content"] = []interface{}{
				map[string]interface{}{
					"type":        "tool_result",
					"tool_use_id": toolCallID,
					"content":     content,
				},
			}
			newMessages = append(newMessages, newMsg)
			continue
		}

		// Handle assistant messages with tool_calls.
		if role == "assistant" {
			if toolCalls, ok := newMsg["tool_calls"].([]interface{}); ok && len(toolCalls) > 0 {
				// Convert tool_calls to tool_use blocks.
				toolUseBlocks := make([]interface{}, 0, len(toolCalls))
				for _, tc := range toolCalls {
					if tcMap, ok := tc.(map[string]interface{}); ok {
						id := ""
						if idVal, ok := tcMap["id"].(string); ok {
							id = idVal
						}
						fn := tcMap["function"]
						name := ""
						args := "{}"
						if fnMap, ok := fn.(map[string]interface{}); ok {
							if n, ok := fnMap["name"].(string); ok {
								name = n
							}
							if a, ok := fnMap["arguments"]; ok {
								if s, ok := a.(string); ok {
									args = s
								} else {
									args = toJSON(a)
								}
							}
						}
						toolUseBlocks = append(toolUseBlocks, map[string]interface{}{
							"type":  "tool_use",
							"id":    id,
							"name":  name,
							"input": SafeParseJSON(args, map[string]interface{}{}),
						})
					}
				}
				if content, ok := newMsg["content"].([]interface{}); ok && len(content) > 0 {
					// Keep text content as text blocks.
					for _, c := range content {
						if cMap, ok := c.(map[string]interface{}); ok {
							if t, ok := cMap["type"].(string); ok && t == "text" {
								toolUseBlocks = append([]interface{}{c}, toolUseBlocks...)
							}
						}
					}
				}
				newMsg["content"] = toolUseBlocks
				delete(newMsg, "tool_calls")
				newMessages = append(newMessages, newMsg)
				continue
			}
		}

		// Convert content array to Claude format.
		if content, ok := newMsg["content"].([]interface{}); ok {
			newContent := make([]interface{}, 0, len(content))
			for _, block := range content {
				if blockMap, ok := block.(map[string]interface{}); ok {
					blockType, _ := blockMap["type"].(string)
					switch blockType {
					case "text":
						newContent = append(newContent, map[string]interface{}{
							"type": "text",
							"text": getStringOrDefault(blockMap["text"], ""),
						})
					case "image_url":
						// Convert image_url to image block.
						imageURL := ""
						if iu, ok := blockMap["image_url"].(map[string]interface{}); ok {
							if url, ok := iu["url"].(string); ok {
								imageURL = url
							}
						}
						newContent = append(newContent, map[string]interface{}{
							"type": "image",
							"source": map[string]interface{}{
								"type":       "base64",
								"media_type": "image/jpeg",
								"data":       imageURL, // Note: would need actual base64 conversion
							},
						})
					case "file":
						// Convert file to document block.
						fileData := blockMap["file"]
						newContent = append(newContent, map[string]interface{}{
							"type":   "document",
							"source": fileData,
						})
					default:
						newContent = append(newContent, block)
					}
				}
			}
			newMsg["content"] = newContent
		}

		newMessages = append(newMessages, newMsg)
	}

	result["messages"] = newMessages
	return result
}

// EnforceCacheControlBlockLimit enforces the cache control block limit for Claude.
// Kept in sync with open-sse/translator/helpers/claudeHelper.ts enforceCacheControlBlockLimit.
func EnforceCacheControlBlockLimit(body map[string]interface{}, maxBlocks int) {
	marked := make([]map[string]interface{}, 0)
	addMarked := func(value interface{}) {
		block, ok := value.(map[string]interface{})
		if !ok || !isTruthy(block["cache_control"]) {
			return
		}
		marked = append(marked, block)
	}

	if system, ok := body["system"].([]interface{}); ok {
		for _, block := range system {
			addMarked(block)
		}
	}
	if tools, ok := body["tools"].([]interface{}); ok {
		for _, block := range tools {
			addMarked(block)
		}
	}
	if messages, ok := body["messages"].([]interface{}); ok {
		for _, message := range messages {
			if msg, ok := message.(map[string]interface{}); ok {
				if content, ok := msg["content"].([]interface{}); ok {
					for _, block := range content {
						addMarked(block)
					}
				}
			}
		}
	}

	for i := 0; i < len(marked)-maxBlocks; i++ {
		delete(marked[i], "cache_control")
	}
}

func isTruthy(value interface{}) bool {
	if value == nil {
		return false
	}
	switch v := value.(type) {
	case bool:
		return v
	case string:
		return v != ""
	case int:
		return v != 0
	case int64:
		return v != 0
	case float64:
		return v != 0
	default:
		return true
	}
}

package helpers

import (
	"crypto/sha256"
	"encoding/hex"
	"strings"
)

// ToolCallHelper provides functions for handling tool calls in requests/responses.
// Kept in sync with open-sse/translator/helpers/toolCallHelper.ts

const (
	alphanum9 = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
)

// ToolNameAliases maps shortened/aliased tool names to their original names.
type ToolNameAliases map[string]string

// ToolFunction represents a function definition in a tool.
type ToolFunction map[string]interface{}

// ToolCallRecord represents a tool call in a request.
type ToolCallRecord map[string]interface{}

// ToolMessage represents a message with tool calls.
type ToolMessage map[string]interface{}

// ToolCallBody represents a request body with tools.
type ToolCallBody map[string]interface{}

// toRecord safely converts a value to a map[string]interface{}.
func toRecord(v interface{}) map[string]interface{} {
	if m, ok := v.(map[string]interface{}); ok {
		return m
	}
	return nil
}

// aliasOpenAIToolName creates a safe alias for an OpenAI tool name.
// Returns the original name if it's already valid, otherwise creates a shortened alias.
func aliasOpenAIToolName(name string, maxLength int, aliases ToolNameAliases) string {
	if name == "" || maxLength < 1 {
		return name
	}

	// Replace invalid characters with underscore.
	safe := strings.Map(func(r rune) rune {
		if (r >= 'A' && r <= 'Z') || (r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '_' || r == '-' {
			return r
		}
		return '_'
	}, name)

	if safe == name && len(safe) <= maxLength {
		return safe
	}

	// Create hash-based alias.
	hash := sha256.Sum256([]byte(name))
	hashHex := hex.EncodeToString(hash[:])[:12]

	prefixLength := maxLength - len(hashHex) - 1
	if prefixLength < 0 {
		prefixLength = 0
	}

	var shortened string
	if prefixLength > 0 && len(safe) > prefixLength {
		shortened = safe[:prefixLength] + "_" + hashHex
	} else {
		shortened = hashHex[:maxLength]
	}

	aliases[shortened] = name
	return shortened
}

// NormalizeOpenAIToolNames mutates an OpenAI-compatible request so every function name
// satisfies a provider's maximum length and [A-Za-z0-9_-] character constraints.
// Returns alias → original entries for response restoration.
// Rejects ambiguous aliases before changing any name in the request.
func NormalizeOpenAIToolNames(body map[string]interface{}, maxLength int) ToolNameAliases {
	aliases := make(ToolNameAliases)
	if maxLength < 1 {
		return aliases
	}

	type updateTarget struct {
		target map[string]interface{}
		name   string
	}

	updates := []updateTarget{}
	claimedNames := make(map[string]struct {
		original string
		aliased  bool
	})

	planAlias := func(target map[string]interface{}, original string) {
		if original == "" {
			return
		}
		name := aliasOpenAIToolName(original, maxLength, aliases)
		if name == "" {
			return
		}

		// Response restoration also falls back to case-insensitive matching.
		// A generated alias must not shadow another original, including an already valid short name.
		key := strings.ToLower(name)
		aliased := name != original
		claimed, exists := claimedNames[key]
		if exists && claimed.original != original && (claimed.aliased || aliased) {
			panic("Tool names become ambiguous after length normalization.")
		}
		if !exists || aliased {
			claimedNames[key] = struct {
				original string
				aliased  bool
			}{original, aliased}
		}
		updates = append(updates, updateTarget{target, name})
	}

	root := body

	// Process tools array.
	if tools, ok := root["tools"].([]interface{}); ok {
		for _, tool := range tools {
			if fn := toRecord(toRecord(tool)["function"]); fn != nil {
				if name, ok := fn["name"].(string); ok {
					planAlias(fn, name)
				}
			}
		}
	}

	// Process tool_choice.function.
	if toolChoice, ok := root["tool_choice"].(map[string]interface{}); ok {
		if fn := toRecord(toolChoice["function"]); fn != nil {
			if name, ok := fn["name"].(string); ok {
				planAlias(fn, name)
			}
		}
	}

	// Process messages array.
	if messages, ok := root["messages"].([]interface{}); ok {
		for _, msg := range messages {
			if msgMap := toRecord(msg); msgMap != nil {
				if toolCalls, ok := msgMap["tool_calls"].([]interface{}); ok {
					for _, tc := range toolCalls {
						if tcMap := toRecord(tc); tcMap != nil {
							if fn := toRecord(tcMap["function"]); fn != nil {
								if name, ok := fn["name"].(string); ok {
									planAlias(fn, name)
								}
							}
						}
					}
				}
			}
		}
	}

	// Apply all updates.
	for _, u := range updates {
		u.target["name"] = u.name
	}

	return aliases
}

// FallbackToolCallID generates a fallback tool call ID when one is missing.
// Uses a simple counter-based approach.
var toolCallCounter int

func FallbackToolCallID() string {
	toolCallCounter++
	return "call_fallback_" + string(rune('a'+toolCallCounter%26)) + string(rune('a'+(toolCallCounter/26)%26))
}

// EnsureToolCallIDs ensures all tool calls in messages have IDs.
// Mutates the messages array in place.
func EnsureToolCallIDs(messages []map[string]interface{}) {
	for _, msg := range messages {
		if toolCalls, ok := msg["tool_calls"].([]interface{}); ok {
			for _, tc := range toolCalls {
				if tcMap := toRecord(tc); tcMap != nil {
					if _, ok := tcMap["id"]; !ok {
						tcMap["id"] = FallbackToolCallID()
					}
				}
			}
		}
	}
}

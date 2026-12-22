package request

import (
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"maps"
	"regexp"
	"slices"
	"strings"

	"omniroute/internal/translator"
	"omniroute/internal/translator/helpers"
)

const (
	claudeOAuthToolPrefix         = "proxy_"
	claudeToolNameMax             = 64
	claudeToolChoiceRequired      = "any"
	copilotReasoningSummaryMarker = "_omnirouteCopilotReasoningSummary"
)

var (
	claudeStubToolNameRegex  = regexp.MustCompile(`^[a-zA-Z0-9_-]{1,128}$`)
	claudeToolNameRegex      = regexp.MustCompile(`^[a-zA-Z0-9_-]+$`)
	claudeBase64DataURLRegex = regexp.MustCompile(`^data:([^;]+);base64,([\s\S]+)$`)
)

// openaiToClaudeRequest translates an OpenAI-format request to Claude format.
func openaiToClaudeRequest(
	model string,
	body map[string]any,
	stream bool,
	credentials map[string]any,
) (map[string]any, error) {
	// Check if tool prefix should be disabled
	disableToolPrefix := false
	if body["_disableToolPrefix"] == true {
		disableToolPrefix = true
	}

	routedProvider := ""
	if credentials != nil {
		if p, ok := credentials["_provider"].(string); ok {
			routedProvider = p
		}
	}
	isKimiCoding := routedProvider == "kimi-coding" || routedProvider == "kimi-coding-apikey"

	// Tool name mapping for Claude OAuth
	toolNameMap := make(map[string]string)

	result := map[string]any{
		"model":      model,
		"max_tokens": helpers.AdjustMaxTokens(body, helpers.AdjustMaxTokensOptions{HonorExplicitCap: true}),
		"stream":     stream,
		"messages":   []any{},
	}

	// Temperature
	modelForcesThinking := (routedProvider == "" || routedProvider == "claude") &&
		strings.Contains(strings.ToLower(model), "claude-") &&
		(strings.Contains(strings.ToLower(model), "opus-4") || strings.Contains(strings.ToLower(model), "sonnet-4"))

	if temp, ok := body["temperature"]; ok && !modelForcesThinking {
		result["temperature"] = temp
	}
	if _, ok := body["temperature"]; !ok {
		if topP, ok := body["top_p"]; ok {
			result["top_p"] = topP
		}
	}

	// Stop sequences
	stopSequences := []string{}
	if stop, ok := body["stop"]; ok {
		if arr, ok := stop.([]any); ok {
			for _, v := range arr {
				if s, ok := v.(string); ok && s != "" {
					stopSequences = append(stopSequences, s)
				}
			}
		} else if s, ok := stop.(string); ok && s != "" {
			stopSequences = append(stopSequences, s)
		}
	}
	if len(stopSequences) > 0 {
		result["stop_sequences"] = stopSequences
	}

	// Thinking configuration (computed before message conversion so
	// getContentBlocksFromMessage reflects the final outbound thinking state).
	if isKimiCoding {
		applyKimiCodingThinking(result, body)
	} else {
		mapped := claudeThinkingFromOpenAIRequest(body, model)
		if mapped.thinking != nil {
			result["thinking"] = mapped.thinking
		}
		if mapped.effort != "" {
			outputConfig := map[string]any{}
			if existing, ok := result["output_config"].(map[string]any); ok && existing != nil {
				maps.Copy(outputConfig, existing)
			}
			outputConfig["effort"] = mapped.effort
			result["output_config"] = outputConfig
		}
	}

	// Tool choice handling
	requestedToolChoice := extractAllowedTools(body["tool_choice"])
	var thinkingToolChoiceMap map[string]any
	if requestedToolChoice != nil {
		thinkingToolChoiceMap = convertAllowedToolsChoice(requestedToolChoice)
	} else {
		thinkingToolChoiceMap = convertOpenAIToolChoice(body["tool_choice"])
	}

	forcedType := ""
	if declaresNamedOpenAITool(body["tools"]) && thinkingToolChoiceMap != nil {
		if t, ok := thinkingToolChoiceMap["type"].(string); ok {
			forcedType = t
		}
	}
	if !isKimiCoding && forcedType != "" && forcedType != "auto" && forcedType != "none" {
		delete(result, "thinking")
	}

	if !isKimiCoding {
		callerMaxTokens, _ := result["max_tokens"].(int)
		var thinkingMap map[string]any
		if tm, ok := result["thinking"].(map[string]any); ok {
			thinkingMap = tm
		}
		fittedMaxTokens, fittedThinking := fitThinkingToMaxTokens(
			model,
			callerMaxTokens,
			thinkingMap,
			routedProvider,
		)
		result["max_tokens"] = fittedMaxTokens
		if fittedThinking == nil {
			delete(result, "thinking")
		} else {
			result["thinking"] = applyCopilotSummarizedThinkingDisplay(fittedThinking, body)
		}
	}

	delete(result, copilotReasoningSummaryMarker)

	// Final guard: Claude rejects temperature whenever extended thinking is enabled.
	if thinking, ok := result["thinking"].(map[string]any); ok && thinking["type"] != "disabled" {
		delete(result, "temperature")
	}

	thinkingEnabledForRequest := false
	thinkingTypeForRequest := ""
	if thinking, ok := result["thinking"].(map[string]any); ok {
		if t, ok := thinking["type"].(string); ok {
			thinkingTypeForRequest = t
		}
		if thinking["type"] != "disabled" {
			thinkingEnabledForRequest = true
		}
	}

	// Process messages
	systemParts := []string{}
	messages := []any{}
	if msgs, ok := body["messages"].([]any); ok {
		// Extract system messages
		nonSystemMessages := []any{}
		for _, msg := range msgs {
			if msgMap, ok := msg.(map[string]any); ok {
				role := msgMap["role"]
				if role == "system" || role == "developer" {
					text := normalizeContentToString(msgMap["content"])
					if text != "" {
						systemParts = append(systemParts, text)
					}
				} else {
					nonSystemMessages = append(nonSystemMessages, msg)
				}
			}
		}

		// Count tool_use ids for ambiguity detection
		toolUseIdCounts := make(map[string]int)
		for _, m := range nonSystemMessages {
			if msgMap, ok := m.(map[string]any); ok {
				if toolCalls, ok := msgMap["tool_calls"].([]any); ok {
					for _, tc := range toolCalls {
						if tcMap, ok := tc.(map[string]any); ok {
							if id, ok := tcMap["id"].(string); ok && id != "" {
								toolUseIdCounts[id]++
							}
						}
					}
				}
			}
		}
		ambiguousToolUseIds := make(map[string]bool)
		for id, count := range toolUseIdCounts {
			if count > 1 {
				ambiguousToolUseIds[id] = true
			}
		}

		// Process messages with merging logic
		var currentRole string
		var currentParts []any
		pendingToolUseIds := []string{}

		flushCurrentMessage := func() {
			if currentRole != "" && len(currentParts) > 0 {
				messages = append(messages, map[string]any{
					"role":    currentRole,
					"content": currentParts,
				})
				currentParts = nil
			}
		}

		for _, msg := range nonSystemMessages {
			msgMap, ok := msg.(map[string]any)
			if !ok {
				continue
			}

			role := ""
			if r, ok := msgMap["role"].(string); ok {
				role = r
			}
			newRole := "assistant"
			if role == "user" || role == "tool" {
				newRole = "user"
			}

			blocks := getContentBlocksFromMessage(
				msgMap,
				toolNameMap,
				disableToolPrefix,
				thinkingEnabledForRequest,
				isKimiCoding,
				map[string]any{
					"provider":            routedProvider,
					"model":               model,
					"disabled":            credentials != nil && credentials["_videoTranscriptSensitive"] == true,
					"ambiguousToolUseIds": ambiguousToolUseIds,
					"connectionId":        credentials["_connectionId"],
				},
				pendingToolUseIds,
				thinkingTypeForRequest,
			)

			if newRole == "assistant" {
				pendingToolUseIds = nil
				for _, b := range blocks {
					if bMap, ok := b.(map[string]any); ok {
						if bMap["type"] == "tool_use" {
							if id, ok := bMap["id"].(string); ok {
								pendingToolUseIds = append(pendingToolUseIds, id)
							}
						}
					}
				}
			}

			hasToolUse := false
			hasToolResult := false
			for _, b := range blocks {
				if bMap, ok := b.(map[string]any); ok {
					if bMap["type"] == "tool_use" {
						hasToolUse = true
					}
					if bMap["type"] == "tool_result" {
						hasToolResult = true
					}
				}
			}

			if hasToolResult {
				toolResultBlocks := []any{}
				otherBlocks := []any{}
				for _, b := range blocks {
					if bMap, ok := b.(map[string]any); ok && bMap["type"] == "tool_result" {
						toolResultBlocks = append(toolResultBlocks, b)
					} else {
						otherBlocks = append(otherBlocks, b)
					}
				}

				flushCurrentMessage()

				if len(toolResultBlocks) > 0 {
					messages = append(messages, map[string]any{
						"role":    "user",
						"content": toolResultBlocks,
					})
				}

				if len(otherBlocks) > 0 {
					currentRole = newRole
					currentParts = append(currentParts, otherBlocks...)
				}
				continue
			}

			if currentRole != newRole {
				flushCurrentMessage()
				currentRole = newRole
			}

			currentParts = append(currentParts, blocks...)

			if hasToolUse {
				flushCurrentMessage()
			}
		}

		flushCurrentMessage()

		// Remove assistant messages with empty content
		filteredMessages := []any{}
		for _, msg := range messages {
			if msgMap, ok := msg.(map[string]any); ok {
				if msgMap["role"] == "assistant" {
					if content, ok := msgMap["content"].([]any); ok && len(content) == 0 {
						continue
					}
				}
				filteredMessages = append(filteredMessages, msg)
			}
		}
		messages = mergeAdjacentClaudeMessages(filteredMessages)

		// Add cache_control to last assistant message
		for _, message := range slices.Backward(messages) {
			if msgMap, ok := message.(map[string]any); ok {
				if msgMap["role"] == "assistant" {
					if content, ok := msgMap["content"].([]any); ok && len(content) > 0 {
						lastBlock := content[len(content)-1]
						if blockMap, ok := lastBlock.(map[string]any); ok {
							blockMap["cache_control"] = createClaudeTailCacheControl(routedProvider)
						}
						break
					}
				}
			}

			userTurns := make([]int, 0)
			for i, value := range messages {
				if message, ok := value.(map[string]any); ok && message["role"] == "user" {
					userTurns = append(userTurns, i)
				}
			}
			if len(userTurns) >= 2 {
				if message, ok := messages[userTurns[len(userTurns)-2]].(map[string]any); ok {
					if content, ok := message["content"].([]any); ok && len(content) > 0 {
						if block, ok := content[len(content)-1].(map[string]any); ok {
							block["cache_control"] = createClaudeTailCacheControl(routedProvider)
						}
					}
				}
			}
		}
	}

	result["messages"] = messages

	// Tools
	allowedTools := extractAllowedTools(body["tool_choice"])
	if tools, ok := body["tools"].([]any); ok && len(tools) > 0 {
		translatedTools := []any{}
		for _, tool := range tools {
			if toolMap, ok := tool.(map[string]any); ok {
				toolData := unwrapOpenAIToolDefinition(toolMap)
				originalName := ""
				if n, ok := toolData["name"].(string); ok {
					originalName = strings.TrimSpace(n)
				}
				if originalName == "" {
					continue
				}

				toolName := claudeToolName(originalName, disableToolPrefix)
				if !disableToolPrefix {
					toolNameMap[toolName] = originalName
				}

				rawSchema := toolData["parameters"]
				if rawSchema == nil {
					rawSchema = toolData["input_schema"]
				}
				if rawSchema == nil {
					rawSchema = map[string]any{"type": "object", "properties": map[string]any{}, "required": []any{}}
				}

				schemaMap, ok := rawSchema.(map[string]any)
				if !ok {
					schemaMap = map[string]any{"type": "object", "properties": map[string]any{}, "required": []any{}}
				}

				// Ensure properties exists for object type
				if schemaMap["type"] == "object" && schemaMap["properties"] == nil {
					schemaMap["properties"] = map[string]any{}
				}

				normalizedSchema := normalizeClaudeToolInputSchema(schemaMap)

				toolEntry := map[string]any{
					"name":         toolName,
					"description":  toolData["description"],
					"input_schema": normalizedSchema,
				}
				if toolData["strict"] == true {
					toolEntry["strict"] = true
				}

				translatedTools = append(translatedTools, toolEntry)
			}
		}

		// Filter out tools with empty names
		filteredTools := []any{}
		for _, tool := range translatedTools {
			if toolMap, ok := tool.(map[string]any); ok {
				if name, ok := toolMap["name"].(string); ok && strings.TrimSpace(name) != "" {
					filteredTools = append(filteredTools, tool)
				}
			}
		}
		result["tools"] = filteredTools

		// Filter by allowed_tools
		if allowedTools != nil {
			originalNameOf := func(tool map[string]any) string {
				if disableToolPrefix {
					return tool["name"].(string)
				}
				if orig, ok := toolNameMap[tool["name"].(string)]; ok {
					return orig
				}
				return tool["name"].(string)
			}
			allowed := []any{}
			kept := []string{}
			for _, tool := range filteredTools {
				if toolMap, ok := tool.(map[string]any); ok {
					if allowedTools.Names[originalNameOf(toolMap)] {
						allowed = append(allowed, tool)
						kept = append(kept, originalNameOf(toolMap))
					}
				}
			}
			if len(allowed) > 0 {
				result["tools"] = allowed
				allowedTools.Kept = kept
			}
		}

		// Cache breakpoint on last non-defer-loading tool
		if toolsArr, ok := result["tools"].([]any); ok {
			for _, t := range slices.Backward(toolsArr) {
				if toolMap, ok := t.(map[string]any); ok {
					if toolMap["defer_loading"] != true {
						toolMap["cache_control"] = createDefaultClaudeCacheControl(routedProvider)
						break
					}
				}
			}
		}
	}

	// Tool choice
	if allowedTools != nil {
		result["tool_choice"] = convertAllowedToolsChoice(allowedTools)
	} else if body["tool_choice"] != nil {
		result["tool_choice"] = convertOpenAIToolChoice(body["tool_choice"])
	}

	// Use prefixed name for forced tool
	if forced, ok := result["tool_choice"].(map[string]any); ok {
		if forced["type"] == "tool" {
			if name, ok := forced["name"].(string); ok {
				prefixedForced := claudeToolName(name, false)
				if toolNameMap[prefixedForced] != "" {
					forced["name"] = prefixedForced
				}
			}
		}
	}

	// parallel_tool_calls
	if body["parallel_tool_calls"] == false {
		if tools, ok := result["tools"].([]any); ok && len(tools) > 0 {
			choice := result["tool_choice"]
			if choice == nil {
				choice = map[string]any{"type": "auto"}
			}
			if choiceMap, ok := choice.(map[string]any); ok {
				if choiceMap["type"] != "none" {
					choiceMap["disable_parallel_tool_use"] = true
					result["tool_choice"] = choiceMap
				}
			}
		}
	}

	// Stub tools for history with tool_use but no tools declared
	if tools, _ := result["tools"].([]any); len(tools) == 0 {
		stubNames := make(map[string]bool)
		for _, msg := range messages {
			if msgMap, ok := msg.(map[string]any); ok {
				if content, ok := msgMap["content"].([]any); ok {
					for _, block := range content {
						if blockMap, ok := block.(map[string]any); ok {
							if blockMap["type"] == "tool_use" {
								if name, ok := blockMap["name"].(string); ok {
									if claudeStubToolNameRegex.MatchString(name) {
										stubNames[name] = true
									}
								}
							}
						}
					}
				}
			}
		}
		if len(stubNames) > 0 {
			stubTools := []any{}
			for name := range stubNames {
				stubTools = append(stubTools, map[string]any{
					"name":         name,
					"description":  "Called earlier in this conversation; not available now.",
					"input_schema": map[string]any{"type": "object", "properties": map[string]any{}},
				})
			}
			result["tools"] = stubTools
			result["tool_choice"] = map[string]any{"type": "none"}
		}
	}
	if tools, _ := result["tools"].([]any); len(tools) == 0 {
		delete(result, "tool_choice")
	}

	// response_format
	if rf, ok := body["response_format"].(map[string]any); ok {
		if rf["type"] == "json_schema" {
			if schema, ok := rf["json_schema"].(map[string]any); ok {
				if s, ok := schema["schema"].(map[string]any); ok {
					schemaJSON, _ := json.MarshalIndent(s, "", "  ")
					systemParts = append(systemParts,
						"You must respond with valid JSON that strictly follows this JSON schema:\n```json\n"+string(schemaJSON)+"\n```\nRespond ONLY with the JSON object, no other text and no markdown code fences.")
				}
			}
		} else if rf["type"] == "json_object" {
			systemParts = append(systemParts,
				"You must respond with valid JSON. Respond ONLY with a JSON object, no other text and no markdown code fences.")
		}
	}

	// System messages
	if len(systemParts) > 0 {
		systemText := strings.Join(systemParts, "\n")
		systemBlock := map[string]any{
			"type":          "text",
			"text":          systemText,
			"cache_control": createDefaultClaudeCacheControl(routedProvider),
		}
		if bodySystem, ok := body["system"]; ok {
			if sysArr, ok := bodySystem.([]any); ok {
				result["system"] = append(sysArr, systemBlock)
			} else if sysStr, ok := bodySystem.(string); ok && sysStr != "" {
				result["system"] = []any{
					map[string]any{"type": "text", "text": sysStr},
					systemBlock,
				}
			} else {
				result["system"] = []any{systemBlock}
			}
		} else {
			result["system"] = []any{systemBlock}
		}
	} else if body["system"] != nil {
		if sysArr, ok := body["system"].([]any); ok {
			result["system"] = sysArr
		} else if sysStr, ok := body["system"].(string); ok && sysStr != "" {
			result["system"] = []any{map[string]any{"type": "text", "text": sysStr}}
		}
	}

	// Attach toolNameMap
	if len(toolNameMap) > 0 {
		result["_toolNameMap"] = toolNameMap
	}

	// Empty messages guard
	if len(messages) == 0 {
		result["messages"] = []any{
			map[string]any{
				"role": "user",
				"content": []any{
					map[string]any{"type": "text", "text": "."},
				},
			},
		}
	}

	return result, nil
}

// claudeToolName creates a safe tool name for Claude.
func claudeToolName(name string, disablePrefix bool) string {
	if disablePrefix {
		return name
	}
	prefixed := claudeOAuthToolPrefix + name
	if len(prefixed) <= claudeToolNameMax && isValidClaudeToolName(prefixed) {
		return prefixed
	}
	hash := sha256.Sum256([]byte(name))
	hashHex := hex.EncodeToString(hash[:])[:12]
	room := claudeToolNameMax - len(claudeOAuthToolPrefix) - len(hashHex) - 1
	safe := strings.Map(func(r rune) rune {
		if (r >= 'A' && r <= 'Z') || (r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '_' || r == '-' {
			return r
		}
		return '_'
	}, name)
	if room > 0 && len(safe) > room {
		safe = safe[:room]
	}
	return claudeOAuthToolPrefix + safe + "_" + hashHex
}

func isValidClaudeToolName(name string) bool {
	return claudeToolNameRegex.MatchString(name)
}

// extractAllowedTools extracts allowed tools from tool_choice.
type AllowedTools struct {
	Required bool
	Names    map[string]bool
	Kept     []string
}

func extractAllowedTools(choice any) *AllowedTools {
	if choice == nil {
		return nil
	}
	choiceMap, ok := choice.(map[string]any)
	if !ok {
		return nil
	}
	if choiceMap["type"] != "allowed_tools" {
		return nil
	}
	spec := choiceMap["allowed_tools"]
	if spec == nil {
		spec = choiceMap
	}
	specMap, ok := spec.(map[string]any)
	if !ok {
		return nil
	}
	names := make(map[string]bool)
	if tools, ok := specMap["tools"].([]any); ok {
		for _, entry := range tools {
			if entryMap, ok := entry.(map[string]any); ok {
				var name string
				if fn, ok := entryMap["function"].(map[string]any); ok {
					if n, ok := fn["name"].(string); ok {
						name = strings.TrimSpace(n)
					}
				} else if n, ok := entryMap["name"].(string); ok {
					name = strings.TrimSpace(n)
				}
				if name != "" {
					names[name] = true
				}
			}
		}
	}
	required := false
	if mode, ok := specMap["mode"].(string); ok {
		required = mode == "required"
	}
	return &AllowedTools{Required: required, Names: names}
}

func convertAllowedToolsChoice(allowed *AllowedTools) map[string]any {
	if !allowed.Required {
		return map[string]any{"type": "auto"}
	}
	if len(allowed.Kept) == 1 {
		return map[string]any{"type": "tool", "name": allowed.Kept[0]}
	}
	return map[string]any{"type": claudeToolChoiceRequired}
}

func convertOpenAIToolChoice(choice any) map[string]any {
	if choice == nil {
		return map[string]any{"type": "auto"}
	}
	if choiceMap, ok := choice.(map[string]any); ok {
		if t, ok := choiceMap["type"].(string); ok {
			if t == "function" {
				if fn, ok := choiceMap["function"].(map[string]any); ok {
					if name, ok := fn["name"].(string); ok {
						return map[string]any{"type": "tool", "name": name}
					}
				}
			}
			if t == "auto" {
				return map[string]any{"type": "auto"}
			}
			if t == "none" {
				return map[string]any{"type": "none"}
			}
			if t == "required" || t == "any" {
				return map[string]any{"type": claudeToolChoiceRequired}
			}
			if t == "tool" {
				if name, ok := choiceMap["name"].(string); ok {
					return map[string]any{"type": "tool", "name": name}
				}
			}
			return map[string]any{"type": "auto"}
		}
	}
	if s, ok := choice.(string); ok {
		if s == "auto" {
			return map[string]any{"type": "auto"}
		}
		if s == "none" {
			return map[string]any{"type": "none"}
		}
		if s == "required" {
			return map[string]any{"type": claudeToolChoiceRequired}
		}
	}
	if choiceMap, ok := choice.(map[string]any); ok {
		if fn, ok := choiceMap["function"].(map[string]any); ok {
			if name, ok := fn["name"].(string); ok {
				return map[string]any{"type": "tool", "name": name}
			}
		}
	}
	return map[string]any{"type": "auto"}
}

// unwrapOpenAIToolDefinition unwraps various tool definition formats.
func unwrapOpenAIToolDefinition(tool map[string]any) map[string]any {
	// Check for function wrapper
	if fn, ok := tool["function"].(map[string]any); ok {
		return fn
	}
	// Check for custom tool
	if tool["type"] == "custom" {
		if custom, ok := tool["custom"].(map[string]any); ok {
			return custom
		}
	}
	// Return as-is
	return tool
}

// normalizeContentToString converts content to string.
func normalizeContentToString(content any) string {
	if content == nil {
		return ""
	}
	if s, ok := content.(string); ok {
		return s
	}
	if arr, ok := content.([]any); ok {
		texts := []string{}
		for _, block := range arr {
			if blockMap, ok := block.(map[string]any); ok {
				if blockMap["type"] == "text" {
					if text, ok := blockMap["text"].(string); ok {
						texts = append(texts, text)
					}
				}
			}
		}
		return strings.Join(texts, "\n")
	}
	return ""
}

// getContentBlocksFromMessage extracts content blocks from a message.
func getContentBlocksFromMessage(
	msg map[string]any,
	toolNameMap map[string]string,
	disableToolPrefix bool,
	thinkingEnabledForRequest bool,
	isKimiCoding bool,
	thinkingBinding map[string]any,
	pendingToolUseIds []string,
	thinkingTypeForRequest string,
) []any {
	blocks := []any{}

	role := ""
	if r, ok := msg["role"].(string); ok {
		role = r
	}

	if role == "tool" {
		toolCallID := ""
		if id, ok := msg["tool_call_id"].(string); ok {
			toolCallID = id
		}
		sanitizedToolUseID := resolveToolResultId(toolCallID, &pendingToolUseIds)
		if sanitizedToolUseID == "" {
			return blocks
		}

		content := msg["content"]
		if arr, ok := content.([]any); ok {
			content = stripEmptyTextBlocks(arr)
		}

		// Hoist cache_control
		hoisted := hoistNestedToolResultCacheControl(content)
		toolResultCacheControl := msg["cache_control"]
		if toolResultCacheControl == nil {
			toolResultCacheControl = hoisted.CacheControl
		}

		block := map[string]any{
			"type":        "tool_result",
			"tool_use_id": sanitizedToolUseID,
			"content":     hoisted.Content,
			"is_error":    false,
		}
		if isErr, ok := msg["is_error"].(bool); ok {
			block["is_error"] = isErr
		}
		if toolResultCacheControl != nil {
			block["cache_control"] = toolResultCacheControl
		}
		blocks = append(blocks, block)
		return blocks
	}

	if role == "user" {
		content := msg["content"]
		if content == nil {
			return blocks
		}
		if s, ok := content.(string); ok {
			if s != "" {
				blocks = append(blocks, map[string]any{"type": "text", "text": s})
			}
		} else if arr, ok := content.([]any); ok {
			for _, part := range arr {
				if partMap, ok := part.(map[string]any); ok {
					partType := ""
					if t, ok := partMap["type"].(string); ok {
						partType = t
					}
					if partType == "text" {
						if text, ok := partMap["text"].(string); ok && text != "" {
							block := map[string]any{"type": "text", "text": text}
							if cacheMarker := userTextCacheMarker(partMap, thinkingBinding); cacheMarker != nil {
								maps.Copy(block, cacheMarker)
							}
							blocks = append(blocks, block)
						}
					} else if partType == "tool_result" {
						toolUseID := ""
						if id, ok := partMap["tool_use_id"].(string); ok {
							toolUseID = id
						}
						sanitizedToolUseID := resolveToolResultId(toolUseID, &pendingToolUseIds)
						if sanitizedToolUseID == "" {
							continue
						}
						resultContent := partMap["content"]
						if arr, ok := resultContent.([]any); ok {
							resultContent = stripEmptyTextBlocks(arr)
						}

						hoisted := hoistNestedToolResultCacheControl(resultContent)
						partCacheControl := partMap["cache_control"]
						if partCacheControl == nil {
							partCacheControl = hoisted.CacheControl
						}

						block := map[string]any{
							"type":        "tool_result",
							"tool_use_id": sanitizedToolUseID,
							"content":     hoisted.Content,
							"is_error":    false,
						}
						if isErr, ok := partMap["is_error"].(bool); ok {
							block["is_error"] = isErr
						}
						if partCacheControl != nil {
							block["cache_control"] = partCacheControl
						}
						blocks = append(blocks, block)
					} else if partType == "image_url" || partType == "image" {
						if imageBlock := openAIImagePartToClaudeBlock(partMap); imageBlock != nil {
							blocks = append(blocks, imageBlock)
						}
					} else if partType == "file" {
						fileData := partMap["file"]
						if fileMap, ok := fileData.(map[string]any); ok {
							fileDataStr := ""
							if fd, ok := fileMap["file_data"].(string); ok {
								fileDataStr = fd
							} else if fd, ok := fileMap["data"].(string); ok {
								fileDataStr = fd
							}
							if fileDataStr != "" {
								if match := claudeBase64DataURLRegex.FindStringSubmatch(fileDataStr); match != nil {
									mediaType := match[1]
									data := strings.ReplaceAll(match[2], "\n", "")
									data = strings.ReplaceAll(data, " ", "")
									if mediaType == "application/pdf" {
										block := map[string]any{
											"type": "document",
											"source": map[string]any{
												"type":       "base64",
												"media_type": mediaType,
												"data":       data,
											},
										}
										if filename, ok := fileMap["filename"].(string); ok {
											block["title"] = filename
										}
										blocks = append(blocks, block)
									} else if strings.HasPrefix(mediaType, "image/") {
										blocks = append(blocks, map[string]any{
											"type": "image",
											"source": map[string]any{
												"type":       "base64",
												"media_type": mediaType,
												"data":       data,
											},
										})
									}
								} else if strings.HasPrefix(fileDataStr, "http://") || strings.HasPrefix(fileDataStr, "https://") {
									block := map[string]any{
										"type":   "document",
										"source": map[string]any{"type": "url", "url": fileDataStr},
									}
									if filename, ok := fileMap["filename"].(string); ok {
										block["title"] = filename
									}
									blocks = append(blocks, block)
								}
							}
						}
					}
				}
			}
		}
		return blocks
	}

	if role == "assistant" {
		if content, ok := msg["content"].([]any); ok {
			for _, part := range content {
				if partMap, ok := part.(map[string]any); ok {
					partType := ""
					if t, ok := partMap["type"].(string); ok {
						partType = t
					}
					if partType == "text" {
						if text, ok := partMap["text"].(string); ok && text != "" {
							blocks = append(blocks, map[string]any{"type": "text", "text": text})
						}
					} else if partType == "thinking" || partType == "redacted_thinking" {
						// Drop unsigned thinking blocks
						if partType == "thinking" {
							sig := partMap["signature"]
							if sig == nil || sig == "" {
								if !isKimiCoding {
									continue
								}
							}
						}
						if partType == "redacted_thinking" {
							data := partMap["data"]
							if data == "" {
								continue
							}
						}
						blocks = append(blocks, partMap)
					} else if partType == "tool_use" {
						if name, ok := partMap["name"].(string); ok && strings.TrimSpace(name) != "" {
							blocks = append(blocks, map[string]any{
								"type":  "tool_use",
								"id":    helpers.SanitizeToolId(getStringOrEmpty(partMap["id"])),
								"name":  name,
								"input": partMap["input"],
							})
						}
					}
				}
			}
		} else if msg["content"] != nil {
			text := ""
			if s, ok := msg["content"].(string); ok {
				text = s
			} else if arr, ok := msg["content"].([]any); ok {
				for _, c := range arr {
					if cm, ok := c.(map[string]any); ok {
						if cm["type"] == "text" {
							if t, ok := cm["text"].(string); ok {
								text += t + "\n"
							}
						}
					}
				}
				text = strings.TrimSpace(text)
			}
			if text != "" {
				blocks = append(blocks, map[string]any{"type": "text", "text": text})
			}
		}

		if toolCalls, ok := msg["tool_calls"].([]any); ok {
			for _, tc := range toolCalls {
				if tcMap, ok := tc.(map[string]any); ok {
					if tcMap["type"] == "function" {
						fn := tcMap["function"]
						if fnMap, ok := fn.(map[string]any); ok {
							fnName := ""
							if n, ok := fnMap["name"].(string); ok {
								fnName = strings.TrimSpace(n)
							}
							if fnName == "" {
								continue
							}
							toolName := claudeToolName(fnName, disableToolPrefix)
							args := fnMap["arguments"]
							input := helpers.SafeParseJSON(args, map[string]any{})
							blocks = append(blocks, map[string]any{
								"type":  "tool_use",
								"id":    helpers.SanitizeToolId(getStringOrEmpty(tcMap["id"])),
								"name":  toolName,
								"input": input,
							})
						}
					}
				}
			}
		}

		return blocks
	}

	return blocks
}

func getStringOrEmpty(v any) string {
	if s, ok := v.(string); ok {
		return s
	}
	return ""
}

// userTextCacheMarker returns cache_control marker for user text parts.
func userTextCacheMarker(part map[string]any, binding map[string]any) map[string]any {
	if binding["provider"] == "digitalocean" {
		if cc, ok := part["cache_control"]; ok {
			return map[string]any{"cache_control": cc}
		}
	}
	return nil
}

// hoistNestedToolResultCacheControl hoists cache_control from tool_result content.
type hoistedResult struct {
	Content      any
	CacheControl any
}

func hoistNestedToolResultCacheControl(content any) hoistedResult {
	if arr, ok := content.([]any); ok {
		var cacheControl any
		found := false
		cleaned := make([]any, len(arr))
		for i, block := range arr {
			if blockMap, ok := block.(map[string]any); ok {
				if _, hasCC := blockMap["cache_control"]; hasCC {
					found = true
					if cacheControl == nil {
						cacheControl = blockMap["cache_control"]
					}
					newBlock := make(map[string]any, len(blockMap))
					for k, v := range blockMap {
						if k != "cache_control" {
							newBlock[k] = v
						}
					}
					cleaned[i] = newBlock
					continue
				}
			}
			cleaned[i] = block
		}
		if found {
			return hoistedResult{Content: cleaned, CacheControl: cacheControl}
		}
		return hoistedResult{Content: content, CacheControl: nil}
	}
	return hoistedResult{Content: content, CacheControl: nil}
}

// stripEmptyTextBlocks removes empty text blocks.
func stripEmptyTextBlocks(content []any) []any {
	result := []any{}
	for _, block := range content {
		if blockMap, ok := block.(map[string]any); ok {
			if blockMap["type"] == "text" {
				text := ""
				if t, ok := blockMap["text"].(string); ok {
					text = t
				}
				if text == "" {
					continue
				}
			}
			if blockMap["type"] == "tool_result" {
				if nestedContent, ok := blockMap["content"].([]any); ok {
					blockMap["content"] = stripEmptyTextBlocks(nestedContent)
				}
			}
		}
		result = append(result, block)
	}
	return result
}

func createClaudeTailCacheControl(provider string) map[string]any {
	return map[string]any{"type": "ephemeral"}
}

func createDefaultClaudeCacheControl(provider string) map[string]any {
	return map[string]any{"type": "ephemeral", "ttl": "1h"}
}

func normalizeClaudeToolInputSchema(schema map[string]any) map[string]any {
	// Simplified normalization - remove unsupported keys
	result := make(map[string]any, len(schema))
	maps.Copy(result, schema)
	// Ensure properties exists for object type
	if result["type"] == "object" && result["properties"] == nil {
		result["properties"] = map[string]any{}
	}
	return result
}

func openAIImagePartToClaudeBlock(part map[string]any) map[string]any {
	imageURL := ""
	if iu, ok := part["image_url"].(map[string]any); ok {
		if url, ok := iu["url"].(string); ok {
			imageURL = url
		}
	}
	if imageURL == "" {
		return nil
	}
	// Check if it's a data URL
	if strings.HasPrefix(imageURL, "data:") {
		if match := claudeBase64DataURLRegex.FindStringSubmatch(imageURL); match != nil {
			mediaType := match[1]
			data := strings.ReplaceAll(match[2], "\n", "")
			data = strings.ReplaceAll(data, " ", "")
			return map[string]any{
				"type": "image",
				"source": map[string]any{
					"type":       "base64",
					"media_type": mediaType,
					"data":       data,
				},
			}
		}
	}
	// URL-based image
	return map[string]any{
		"type": "image",
		"source": map[string]any{
			"type": "url",
			"url":  imageURL,
		},
	}
}

func resolveToolResultId(toolCallID string, pendingToolUseIds *[]string) string {
	if toolCallID != "" {
		sanitized := helpers.SanitizeToolId(toolCallID)
		if pendingToolUseIds != nil && len(*pendingToolUseIds) > 0 {
			for i, pending := range *pendingToolUseIds {
				if pending == sanitized {
					*pendingToolUseIds = slices.Delete(*pendingToolUseIds, i, i+1)
					break
				}
			}
		}
		return sanitized
	}
	if pendingToolUseIds != nil && len(*pendingToolUseIds) > 0 {
		id := (*pendingToolUseIds)[0]
		*pendingToolUseIds = (*pendingToolUseIds)[1:]
		return id
	}
	return ""
}

func mergeAdjacentClaudeMessages(messages []any) []any {
	merged := make([]any, 0, len(messages))
	for _, value := range messages {
		message, ok := value.(map[string]any)
		if !ok {
			continue
		}
		content, ok := message["content"].([]any)
		if !ok {
			if text, ok := message["content"].(string); ok {
				content = []any{map[string]any{"type": "text", "text": text}}
			}
		}

		if len(merged) == 0 {
			copy := make(map[string]any, len(message))
			maps.Copy(copy, message)
			copy["content"] = content
			merged = append(merged, copy)
			continue
		}

		last := merged[len(merged)-1].(map[string]any)
		if last["role"] != message["role"] {
			copy := make(map[string]any, len(message))
			maps.Copy(copy, message)
			copy["content"] = content
			merged = append(merged, copy)
			continue
		}

		lastContent, _ := last["content"].([]any)
		toolResults := make([]any, 0, len(lastContent)+len(content))
		otherContent := make([]any, 0, len(lastContent)+len(content))
		for _, block := range append(lastContent, content...) {
			if blockMap, ok := block.(map[string]any); ok && blockMap["type"] == "tool_result" {
				toolResults = append(toolResults, block)
			} else {
				otherContent = append(otherContent, block)
			}
		}
		last["content"] = append(toolResults, otherContent...)
	}
	return merged
}

// Register the translator
func init() {
	translator.Register(translator.FormatOpenAI, translator.FormatClaude, openaiToClaudeRequest, nil)
}

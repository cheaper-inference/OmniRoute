package sse

import (
	"bufio"
	"bytes"
	"errors"
	"io"
	"strings"

	json "github.com/goccy/go-json"
)

// SSEEvent represents a parsed Server-Sent Event
type SSEEvent struct {
	Event string                 `json:"event,omitempty"`
	Data  map[string]interface{} `json:"data,omitempty"`
	ID    string                 `json:"id,omitempty"`
	Retry int                    `json:"retry,omitempty"`
}

// choiceAcc accumulates streaming choice data across chunks
type choiceAcc struct {
	content         stringAccumulator
	refusal         stringAccumulator
	reasoning       stringAccumulator
	toolCalls       map[string]map[string]interface{}
	toolCallKeyByID map[string]string
	latestKeyByIdx  map[int]string
	unknownSeq      int
	finishReason    string
	sawFinishReason bool
}

type stringAccumulator struct {
	first    string
	rest     strings.Builder
	hasValue bool
	multiple bool
}

type fastResponseChunk struct {
	ID        *string
	Created   *float64
	Model     *string
	Choice    fastResponseChoice
	HasChoice bool
	Usage     json.RawMessage
}

type fastResponseChoice struct {
	Index        float64           `json:"index"`
	Delta        fastResponseDelta `json:"delta"`
	FinishReason *string           `json:"finish_reason"`
}

type fastResponseDelta struct {
	Content          string          `json:"content"`
	Refusal          string          `json:"refusal"`
	ReasoningContent json.RawMessage `json:"reasoning_content"`
	Reasoning        json.RawMessage `json:"reasoning"`
	ToolCalls        json.RawMessage `json:"tool_calls"`
}

func (a *stringAccumulator) WriteString(value string) {
	if !a.hasValue {
		a.first = value
		a.hasValue = true
		return
	}
	if !a.multiple {
		a.rest.Grow(len(a.first) + len(value))
		a.rest.WriteString(a.first)
		a.multiple = true
	}
	a.rest.WriteString(value)
}

func (a *stringAccumulator) String() string {
	if a.multiple {
		return a.rest.String()
	}
	return a.first
}

func decodeFastString(raw json.RawMessage) string {
	var value string
	if len(raw) > 0 && json.Unmarshal(raw, &value) == nil {
		return value
	}
	return ""
}

func hasToolCallFragments(raw json.RawMessage) bool {
	if len(raw) == 0 {
		return false
	}
	raw = bytes.TrimSpace(raw)
	return !bytes.Equal(raw, []byte("null")) && !bytes.Equal(raw, []byte("[]"))
}

// ParseSSE parses an SSE stream from an io.Reader and returns a slice of parsed events.
// Uses bufio.NewReaderSize with 64KB buffer and ReadSlice('\n') for line reading
// to handle lines larger than 64KB (bufio.Scanner has a 64KB token limit).
func ParseSSE(reader io.Reader) ([]map[string]interface{}, error) {
	return parseSSEWithBufferSize(reader, 64*1024)
}

func parseSSEWithBufferSize(reader io.Reader, bufferSize int) ([]map[string]interface{}, error) {
	events := make([]map[string]interface{}, 0, 8)
	err := parseSSEPayloads(reader, bufferSize, func(eventType string, payload []byte) {
		var data map[string]interface{}
		if err := json.Unmarshal(payload, &data); err != nil {
			return
		}
		if eventType != "" && data != nil {
			if _, hasType := data["type"]; !hasType {
				data["type"] = eventType
			}
		}
		events = append(events, data)
	})
	return events, err
}

func parseSSEPayloads(reader io.Reader, bufferSize int, consume func(string, []byte)) error {
	bufReader := bufio.NewReaderSize(reader, bufferSize)
	var currentEvent string
	var currentData []byte
	var pendingLine []byte

	flush := func() {
		if len(currentData) == 0 {
			currentEvent = ""
			return
		}

		payload := bytes.TrimSpace(currentData)
		currentData = currentData[:0]

		if len(payload) == 0 || bytes.Equal(payload, []byte("[DONE]")) {
			currentEvent = ""
			return
		}

		consume(currentEvent, payload)
		currentEvent = ""
	}

	processLine := func(line []byte, terminated bool) {
		if terminated {
			line = line[:len(line)-1]
		}
		line = bytes.TrimSuffix(line, []byte("\r"))

		if len(bytes.TrimSpace(line)) == 0 {
			flush()
			pendingLine = pendingLine[:0]
			return
		}

		if bytes.HasPrefix(line, []byte("event:")) {
			if len(currentData) > 0 {
				flush()
			}
			currentEvent = string(bytes.TrimSpace(line[6:]))
			pendingLine = pendingLine[:0]
			return
		}

		if bytes.HasPrefix(line, []byte("data:")) {
			dataLine := bytes.TrimSpace(line[5:])
			if bytes.Equal(dataLine, []byte("[DONE]")) {
				flush()
				currentEvent = ""
				pendingLine = pendingLine[:0]
				return
			}
			if len(currentData) == 0 && len(pendingLine) > 0 {
				currentData = dataLine
				pendingLine = nil
			} else {
				currentData = append(currentData, dataLine...)
				currentData = append(currentData, '\n')
				pendingLine = pendingLine[:0]
			}
			return
		}

		if bytes.HasPrefix(line, []byte("id:")) || bytes.HasPrefix(line, []byte("retry:")) {
			pendingLine = pendingLine[:0]
			return
		}

		pendingLine = pendingLine[:0]
	}

	for {
		line, err := bufReader.ReadSlice('\n')
		if errors.Is(err, bufio.ErrBufferFull) {
			pendingLine = append(pendingLine, line...)
			continue
		}
		if err != nil {
			if errors.Is(err, io.EOF) {
				if len(pendingLine) > 0 {
					pendingLine = append(pendingLine, line...)
					line = pendingLine
				}
				if len(line) > 0 {
					processLine(line, false)
				}
				if len(currentData) > 0 {
					flush()
				}
				break
			}
			return err
		}

		if len(pendingLine) > 0 {
			pendingLine = append(pendingLine, line...)
			line = pendingLine
		}
		processLine(line, true)
	}

	return nil
}

// ParseSSEToOpenAIResponse parses OpenAI-style SSE chunks into a single non-streaming response.
// This is used as a fallback when upstream returns text/event-stream for stream=false.
func ParseSSEToOpenAIResponse(rawSSE string, fallbackModel string) (map[string]interface{}, error) {
	bufferSize := max(16, min(len(rawSSE), 256*1024))
	if bufferSize > 1024 && bufferSize < 16*1024 {
		bufferSize = 1024
	}

	newChoiceAcc := func() *choiceAcc {
		return &choiceAcc{
			finishReason: "stop",
		}
	}

	accs := make(map[int]*choiceAcc)
	var usage map[string]interface{}
	hasDoneMarker := strings.Contains(rawSSE, "[DONE]")
	var firstChunk map[string]interface{}
	var cachedChoiceIndex int
	var cachedChoiceAcc *choiceAcc

	getChoiceAcc := func(index int) *choiceAcc {
		if cachedChoiceAcc != nil && cachedChoiceIndex == index {
			return cachedChoiceAcc
		}
		acc := accs[index]
		if acc == nil {
			acc = newChoiceAcc()
			accs[index] = acc
		}
		cachedChoiceIndex = index
		cachedChoiceAcc = acc
		return acc
	}

	consumeChunk := func(chunk map[string]interface{}) {
		choices, ok := chunk["choices"].([]interface{})
		if !ok || len(choices) == 0 {
			return
		}
		if firstChunk == nil {
			firstChunk = chunk
		}
		for position, choice := range choices {
			choiceMap, _ := choice.(map[string]interface{})
			index := position
			if idx, ok := choiceMap["index"].(float64); ok {
				index = int(idx)
			}

			acc := getChoiceAcc(index)

			delta, _ := choiceMap["delta"].(map[string]interface{})
			if delta != nil {
				if content, ok := delta["content"].(string); ok && content != "" {
					acc.content.WriteString(content)
				}
				if refusal, ok := delta["refusal"].(string); ok && refusal != "" {
					acc.refusal.WriteString(refusal)
				}
				if reasoning, ok := delta["reasoning_content"].(string); ok && reasoning != "" {
					acc.reasoning.WriteString(reasoning)
				}
				// Normalize reasoning alias (NVIDIA kimi-k2.5 etc.)
				if _, hasReasoningContent := delta["reasoning_content"]; !hasReasoningContent {
					if reasoning, ok := delta["reasoning"].(string); ok && reasoning != "" {
						acc.reasoning.WriteString(reasoning)
					}
				}

				if toolCalls, ok := delta["tool_calls"].([]interface{}); ok {
					for _, tc := range toolCalls {
						tcMap, _ := tc.(map[string]interface{})
						accumulateToolCall(acc, tcMap)
					}
				}
			}

			if finishReason, ok := choiceMap["finish_reason"].(string); ok && finishReason != "" {
				acc.finishReason = finishReason
				acc.sawFinishReason = true
			}
		}

		if chunkUsage, ok := chunk["usage"].(map[string]interface{}); ok {
			usage = chunkUsage
		}
	}

	consumeFastFields := func(choice fastResponseChoice, usageRaw json.RawMessage) bool {
		if hasToolCallFragments(choice.Delta.ToolCalls) {
			return false
		}
		acc := getChoiceAcc(int(choice.Index))
		delta := choice.Delta
		if delta.Content != "" {
			acc.content.WriteString(delta.Content)
		}
		if delta.Refusal != "" {
			acc.refusal.WriteString(delta.Refusal)
		}
		if len(delta.ReasoningContent) > 0 && delta.ReasoningContent[0] == '"' {
			if reasoning := decodeFastString(delta.ReasoningContent); reasoning != "" {
				acc.reasoning.WriteString(reasoning)
			}
		}
		if len(delta.ReasoningContent) == 0 && len(delta.Reasoning) > 0 && delta.Reasoning[0] == '"' {
			if reasoning := decodeFastString(delta.Reasoning); reasoning != "" {
				acc.reasoning.WriteString(reasoning)
			}
		}
		if choice.FinishReason != nil && *choice.FinishReason != "" {
			acc.finishReason = *choice.FinishReason
			acc.sawFinishReason = true
		}

		if len(usageRaw) > 0 && usageRaw[0] == '{' {
			var chunkUsage map[string]interface{}
			if json.Unmarshal(usageRaw, &chunkUsage) == nil {
				usage = chunkUsage
			}
		}
		return true
	}

	consumeFastChunk := func(payload []byte) bool {
		chunk, ok := parseFastResponseChunk(payload, firstChunk == nil)
		if !ok {
			return false
		}
		if !chunk.HasChoice {
			return true
		}
		if !consumeFastFields(chunk.Choice, chunk.Usage) {
			return false
		}
		if firstChunk != nil {
			return true
		}

		var id, created, model interface{}
		if chunk.ID != nil {
			id = *chunk.ID
		}
		if chunk.Created != nil {
			created = *chunk.Created
		}
		if chunk.Model != nil {
			model = *chunk.Model
		}
		firstChunk = map[string]interface{}{
			"id":      id,
			"created": created,
			"model":   model,
		}
		return true
	}

	err := parseSSEPayloads(strings.NewReader(rawSSE), bufferSize, func(eventType string, payload []byte) {
		if consumeFastChunk(payload) {
			return
		}
		var chunk map[string]interface{}
		if json.Unmarshal(payload, &chunk) != nil {
			return
		}
		if eventType != "" && chunk != nil {
			if _, hasType := chunk["type"]; !hasType {
				chunk["type"] = eventType
			}
		}
		consumeChunk(chunk)
	})
	if err != nil {
		return nil, err
	}

	if firstChunk == nil {
		return nil, nil
	}

	if len(accs) == 0 {
		accs[0] = newChoiceAcc()
	}

	// Build choices
	type builtChoice struct {
		choice    map[string]interface{}
		streamCut bool
	}

	var built []builtChoice
	for index, acc := range accs {
		producedOutput := acc.content.hasValue || acc.refusal.hasValue ||
			acc.reasoning.hasValue || len(acc.toolCalls) > 0
		streamCut := !acc.sawFinishReason && producedOutput && !hasDoneMarker

		finishReason := acc.finishReason
		if streamCut {
			finishReason = "length" // TRUNCATED_STREAM_FINISH_REASON
		}

		joinedReasoning := strings.TrimSpace(acc.reasoning.String())
		message := map[string]interface{}{
			"role":    "assistant",
			"content": strings.TrimSpace(acc.content.String()),
		}
		if acc.refusal.hasValue {
			message["refusal"] = acc.refusal.String()
		}
		if joinedReasoning != "" {
			message["reasoning_content"] = joinedReasoning
		}

		// Sort tool calls by index
		var sortedToolCalls []map[string]interface{}
		for _, tc := range acc.toolCalls {
			if tc != nil {
				sortedToolCalls = append(sortedToolCalls, tc)
			}
		}

		// Simple sort by index
		for i := 0; i < len(sortedToolCalls)-1; i++ {
			for j := i + 1; j < len(sortedToolCalls); j++ {
				ai := 0
				if idx, ok := sortedToolCalls[i]["index"].(float64); ok {
					ai = int(idx)
				}
				bi := 0
				if idx, ok := sortedToolCalls[j]["index"].(float64); ok {
					bi = int(idx)
				}
				if ai > bi {
					sortedToolCalls[i], sortedToolCalls[j] = sortedToolCalls[j], sortedToolCalls[i]
				}
			}
		}

		// Withhold cut tool calls (simplified - just check if arguments are complete JSON)
		var finalToolCalls []map[string]interface{}
		for _, tc := range sortedToolCalls {
			if streamCut {
				args, _ := tc["function"].(map[string]interface{})["arguments"].(string)
				if !isCompleteToolCallArguments(args) {
					continue
				}
			}
			finalToolCalls = append(finalToolCalls, tc)
		}

		if len(finalToolCalls) > 0 {
			if !acc.sawFinishReason || finishReason != "length" {
				finishReason = "tool_calls"
			}
			message["tool_calls"] = finalToolCalls
		}

		built = append(built, builtChoice{
			choice: map[string]interface{}{
				"index":         index,
				"message":       message,
				"finish_reason": finishReason,
			},
			streamCut: streamCut,
		})
	}

	// Sort by index
	for i := 0; i < len(built)-1; i++ {
		for j := i + 1; j < len(built); j++ {
			if built[i].choice["index"].(int) > built[j].choice["index"].(int) {
				built[i], built[j] = built[j], built[i]
			}
		}
	}

	id := "chatcmpl-" + fallbackModel
	if firstChunk["id"] != nil {
		id = firstChunk["id"].(string)
	}

	result := map[string]interface{}{
		"id":      id,
		"object":  "chat.completion",
		"created": firstChunk["created"],
		"model":   firstChunk["model"],
		"choices": make([]map[string]interface{}, len(built)),
	}

	if result["created"] == nil {
		result["created"] = 1700000000
	}
	if result["model"] == nil {
		result["model"] = fallbackModel
	}

	for i, b := range built {
		result["choices"].([]map[string]interface{})[i] = b.choice
	}

	if usage != nil {
		result["usage"] = usage
	}

	// Mark truncated stream
	anyStreamCut := false
	for _, b := range built {
		if b.streamCut {
			anyStreamCut = true
			break
		}
	}
	if anyStreamCut {
		result["_truncated"] = true
	}

	return result, nil
}

// accumulateToolCall accumulates tool call fragments across streamed chunks
func accumulateToolCall(acc *choiceAcc, tc map[string]interface{}) {
	key := getToolCallKey(acc, tc)
	existing, exists := acc.toolCalls[key]

	deltaArgs := ""
	if fn, ok := tc["function"].(map[string]interface{}); ok {
		if args, ok := fn["arguments"].(string); ok {
			deltaArgs = args
		}
	}

	if exists {
		mergeToolCallFragment(existing, tc, deltaArgs)
		return
	}

	newTC := map[string]interface{}{
		"id": nil,
		"index": func() interface{} {
			if idx, ok := tc["index"].(float64); ok {
				return idx
			}
			return float64(len(acc.toolCalls))
		}(),
		"type": tc["type"],
		"function": map[string]interface{}{
			"name":      tc["function"].(map[string]interface{})["name"],
			"arguments": deltaArgs,
		},
	}

	if newTC["type"] == nil {
		newTC["type"] = "function"
	}
	if fn := newTC["function"].(map[string]interface{}); fn["name"] == nil {
		fn["name"] = "unknown"
	}

	if id, ok := tc["id"].(string); ok {
		newTC["id"] = id
	}

	if acc.toolCalls == nil {
		acc.toolCalls = make(map[string]map[string]interface{})
	}
	acc.toolCalls[key] = newTC
}

func getToolCallKey(acc *choiceAcc, tc map[string]interface{}) string {
	var index *int
	if idx, ok := tc["index"].(float64); ok {
		i := int(idx)
		index = &i
	}

	var latestKey string
	if index != nil {
		latestKey = acc.latestKeyByIdx[*index]
	}

	var key string
	if id, ok := tc["id"].(string); ok && id != "" {
		key = acc.toolCallKeyByID[id]
		if key == "" {
			// Check if there's a pending key with null id
			if latestKey != "" {
				if existing, ok := acc.toolCalls[latestKey]; ok {
					if existing["id"] == nil {
						key = latestKey
					}
				}
			}
			if key == "" {
				key = "id:" + id
			}
		}
		if acc.toolCallKeyByID == nil {
			acc.toolCallKeyByID = make(map[string]string)
		}
		acc.toolCallKeyByID[id] = key
	}

	if key == "" {
		if latestKey != "" {
			key = latestKey
		} else {
			acc.unknownSeq++
			key = "seq:" + string(rune(acc.unknownSeq+'0')) // simplified
		}
	}

	if index != nil {
		if acc.latestKeyByIdx == nil {
			acc.latestKeyByIdx = make(map[int]string)
		}
		acc.latestKeyByIdx[*index] = key
	}

	return key
}

func mergeToolCallFragment(existing map[string]interface{}, tc map[string]interface{}, deltaArgs string) {
	if existing["id"] == nil {
		if id, ok := tc["id"].(string); ok {
			existing["id"] = id
		}
	}
	if existing["index"] == nil {
		if idx, ok := tc["index"].(float64); ok {
			existing["index"] = idx
		}
	}
	if fn, ok := existing["function"].(map[string]interface{}); ok {
		if tcFn, ok := tc["function"].(map[string]interface{}); ok {
			if fn["name"] == nil || fn["name"] == "" {
				if name, ok := tcFn["name"].(string); ok {
					fn["name"] = name
				}
			}
			if args, ok := fn["arguments"].(string); ok {
				fn["arguments"] = args + deltaArgs
			}
		}
	}
}

func isCompleteToolCallArguments(args string) bool {
	args = strings.TrimSpace(args)
	if args == "" {
		return false
	}
	// Check if it's a complete JSON object
	var obj map[string]interface{}
	return json.Unmarshal([]byte(args), &obj) == nil
}

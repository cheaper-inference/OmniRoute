package sse

import (
	"bufio"
	"bytes"
	"cmp"
	"encoding/json"
	"errors"
	"io"
	"slices"
	"strconv"
	"strings"
	"time"
)

// SSEEvent represents a parsed Server-Sent Event
type SSEEvent struct {
	Event string         `json:"event,omitempty"`
	Data  map[string]any `json:"data,omitempty"`
	ID    string         `json:"id,omitempty"`
	Retry int            `json:"retry,omitempty"`
}

// choiceAcc accumulates streaming choice data across chunks
type choiceAcc struct {
	content         stringAccumulator
	refusal         stringAccumulator
	reasoning       stringAccumulator
	toolCalls       map[string]map[string]any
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
func ParseSSE(reader io.Reader) ([]map[string]any, error) {
	return parseSSEWithBufferSize(reader, 64*1024)
}

func parseSSEWithBufferSize(reader io.Reader, bufferSize int) ([]map[string]any, error) {
	events := make([]map[string]any, 0, 8)
	err := parseSSEPayloads(reader, bufferSize, func(eventType string, payload []byte) {
		var data map[string]any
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
func ParseSSEToOpenAIResponse(rawSSE string, fallbackModel string) (map[string]any, error) {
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
	var usage map[string]any
	hasDoneMarker := hasSseDoneMarker(rawSSE)
	var firstChunk map[string]any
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

	consumeChunk := func(chunk map[string]any) {
		if chunkUsage, ok := chunk["usage"].(map[string]any); ok {
			usage = chunkUsage
		}
		choices, ok := chunk["choices"].([]any)
		if !ok || len(choices) == 0 {
			return
		}
		if firstChunk == nil {
			firstChunk = chunk
		}
		for position, choice := range choices {
			choiceMap, _ := choice.(map[string]any)
			index := position
			if idx, ok := choiceMap["index"].(float64); ok {
				index = int(idx)
			}

			acc := getChoiceAcc(index)

			delta, _ := choiceMap["delta"].(map[string]any)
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

				if toolCalls, ok := delta["tool_calls"].([]any); ok {
					for _, tc := range toolCalls {
						tcMap, _ := tc.(map[string]any)
						accumulateToolCall(acc, tcMap)
					}
				}
			}

			if finishReason, ok := choiceMap["finish_reason"].(string); ok && finishReason != "" {
				acc.finishReason = finishReason
				acc.sawFinishReason = true
			}
		}

		if chunkUsage, ok := chunk["usage"].(map[string]any); ok {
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
			var chunkUsage map[string]any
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
			if len(chunk.Usage) > 0 && chunk.Usage[0] == '{' {
				var chunkUsage map[string]any
				if json.Unmarshal(chunk.Usage, &chunkUsage) == nil {
					usage = chunkUsage
				}
			}
			return true
		}
		if !consumeFastFields(chunk.Choice, chunk.Usage) {
			return false
		}
		if firstChunk != nil {
			return true
		}

		var id, created, model any
		if chunk.ID != nil {
			id = *chunk.ID
		}
		if chunk.Created != nil {
			created = *chunk.Created
		}
		if chunk.Model != nil {
			model = *chunk.Model
		}
		firstChunk = map[string]any{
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
		var chunk map[string]any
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
		choice    map[string]any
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
		message := map[string]any{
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
		var sortedToolCalls []map[string]any
		for _, tc := range acc.toolCalls {
			if tc != nil {
				sortedToolCalls = append(sortedToolCalls, tc)
			}
		}

		slices.SortFunc(sortedToolCalls, func(a, b map[string]any) int {
			ai := 0
			if idx, ok := a["index"].(float64); ok {
				ai = int(idx)
			}
			bi := 0
			if idx, ok := b["index"].(float64); ok {
				bi = int(idx)
			}
			return cmp.Compare(ai, bi)
		})

		// Withhold the entire tool-call plan when the stream was cut and any call has incomplete arguments.
		var finalToolCalls []any
		hasIncompleteToolCall := false
		if streamCut {
			for _, tc := range sortedToolCalls {
				fn, _ := tc["function"].(map[string]any)
				args, _ := fn["arguments"].(string)
				if !isCompleteToolCallArguments(args) {
					hasIncompleteToolCall = true
					break
				}
			}
		}
		if !hasIncompleteToolCall {
			for _, tc := range sortedToolCalls {
				finalToolCalls = append(finalToolCalls, tc)
			}
		}

		if len(finalToolCalls) > 0 {
			if !acc.sawFinishReason || !isIncompleteFinishReason(finishReason) {
				finishReason = "tool_calls"
			}
			message["tool_calls"] = finalToolCalls
		}

		built = append(built, builtChoice{
			choice: map[string]any{
				"index":         index,
				"message":       message,
				"finish_reason": finishReason,
			},
			streamCut: streamCut,
		})
	}

	// Sort by index
	slices.SortFunc(built, func(a, b builtChoice) int {
		return cmp.Compare(a.choice["index"].(int), b.choice["index"].(int))
	})

	id := "chatcmpl-" + fallbackModel
	if firstChunk["id"] != nil {
		id = normalizeResponseID(firstChunk["id"])
	}

	choices := make([]any, len(built))
	for i, b := range built {
		choices[i] = b.choice
	}

	result := map[string]any{
		"id":      id,
		"object":  "chat.completion",
		"created": firstChunk["created"],
		"model":   firstChunk["model"],
		"choices": choices,
	}

	if result["created"] == nil {
		result["created"] = time.Now().Unix()
	}
	if result["model"] == nil {
		result["model"] = fallbackModel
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
func accumulateToolCall(acc *choiceAcc, tc map[string]any) {
	key := getToolCallKey(acc, tc)
	existing, exists := acc.toolCalls[key]

	deltaArgs := ""
	fnName := any(nil)
	if fn, ok := tc["function"].(map[string]any); ok {
		fnName = fn["name"]
		if args, ok := fn["arguments"].(string); ok {
			deltaArgs = args
		}
	}

	if exists {
		mergeToolCallFragment(existing, tc, deltaArgs)
		return
	}

	newTC := map[string]any{
		"id": nil,
		"index": func() any {
			if idx, ok := tc["index"].(float64); ok {
				return idx
			}
			return float64(len(acc.toolCalls))
		}(),
		"type": tc["type"],
		"function": map[string]any{
			"name":      fnName,
			"arguments": deltaArgs,
		},
	}

	if newTC["type"] == nil {
		newTC["type"] = "function"
	}
	if fn := newTC["function"].(map[string]any); fn["name"] == nil {
		fn["name"] = "unknown"
	}

	if id, ok := tc["id"].(string); ok {
		newTC["id"] = id
	}

	if acc.toolCalls == nil {
		acc.toolCalls = make(map[string]map[string]any)
	}
	acc.toolCalls[key] = newTC
}

func getToolCallKey(acc *choiceAcc, tc map[string]any) string {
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
			key = "seq:" + strconv.Itoa(acc.unknownSeq)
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

func mergeToolCallFragment(existing map[string]any, tc map[string]any, deltaArgs string) {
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
	if fn, ok := existing["function"].(map[string]any); ok {
		if tcFn, ok := tc["function"].(map[string]any); ok {
			if fn["name"] == nil || fn["name"] == "" || fn["name"] == "unknown" {
				if name, ok := tcFn["name"].(string); ok && name != "" {
					fn["name"] = name
				}
			}
			if args, ok := fn["arguments"].(string); ok {
				fn["arguments"] = appendToolCallArgumentDelta(args, deltaArgs)
			}
		}
	}
}

func appendToolCallArgumentDelta(existing, incoming string) string {
	if incoming == "" {
		return existing
	}
	if existing == "" {
		return incoming
	}
	if incoming == existing {
		return existing
	}
	if strings.HasPrefix(incoming, existing) {
		return incoming
	}
	return existing + incoming
}

func hasSseDoneMarker(rawSSE string) bool {
	for line := range strings.SplitSeq(rawSSE, "\n") {
		trimmed := strings.TrimSuffix(line, "\r")
		if field, val, found := strings.Cut(trimmed, ":"); found && field == "data" {
			if strings.TrimSpace(val) == "[DONE]" {
				return true
			}
		}
	}
	return false
}

func isCompleteToolCallArguments(args string) bool {
	args = strings.TrimSpace(args)
	if args == "" {
		return false
	}
	// Check if it's a complete JSON object
	var obj map[string]any
	return json.Unmarshal([]byte(args), &obj) == nil
}

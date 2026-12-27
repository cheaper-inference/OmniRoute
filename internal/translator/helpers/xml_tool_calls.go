package helpers

import (
	"encoding/json"
	"regexp"
	"strconv"
	"strings"
	"sync/atomic"
)

type XmlToolCall struct {
	ID   string
	Name string
	Args map[string]any
}

type ToolCallCandidate struct {
	Type  string
	Index int
	Match []string
}

type Consumed struct {
	Length      int
	ToolCall    *XmlToolCall
	Passthrough string
}

type XmlInvokeState struct {
	XmlInvokeBuffer string
}

var (
	xmlInvokeEndPattern   = regexp.MustCompile(`</invoke>`)
	xmlParamPattern       = regexp.MustCompile(`<parameter\s+name="([^"]*)"[^>]*>([\s\S]*?)<\/parameter>`)
	xmlToolCallEndPattern = regexp.MustCompile(`</tool_call>`)
	xmlToolCallCounter    atomic.Int64
)

func nextXMLToolCallID(prefix string, callIndex int) string {
	seq := xmlToolCallCounter.Add(1)
	return prefix + strconv.FormatInt(seq, 10) + "_" + strconv.Itoa(callIndex)
}

var CANDIDATE_PATTERNS = []struct {
	Type    string
	Pattern *regexp.Regexp
}{
	{"invoke", regexp.MustCompile(`<invoke\s+name="([^"]*)"\s*>`)},
	{"tool_call_tag", regexp.MustCompile(`<tool_call>`)},
	{"tool_call_text", regexp.MustCompile(`TOOL_CALL\s+([A-Za-z0-9_]+):\s*`)},
}

func findEarliestCandidate(text string) *ToolCallCandidate {
	var earliest *ToolCallCandidate
	for _, cp := range CANDIDATE_PATTERNS {
		match := cp.Pattern.FindStringSubmatchIndex(text)
		if match != nil {
			index := match[0]
			if earliest == nil || index < earliest.Index {
				earliest = &ToolCallCandidate{
					Type:  cp.Type,
					Index: index,
					Match: []string{text[match[0]:match[1]]},
				}
				for i := 2; i < len(match); i += 2 {
					if match[i] >= 0 && match[i+1] >= 0 {
						earliest.Match = append(earliest.Match, text[match[i]:match[i+1]])
					}
				}
			}
		}
	}
	return earliest
}

func parseInvokeBlock(rest string, startMatch []string, callIndex int) *Consumed {
	afterOpen := len(startMatch[0])
	endMatch := xmlInvokeEndPattern.FindStringSubmatchIndex(rest[afterOpen:])
	if endMatch == nil {
		return nil
	}

	innerXml := rest[afterOpen : afterOpen+endMatch[0]]
	args := make(map[string]string)

	matches := xmlParamPattern.FindAllStringSubmatch(innerXml, -1)
	for _, m := range matches {
		if len(m) >= 3 {
			args[m[1]] = strings.TrimSpace(m[2])
		}
	}

	return &Consumed{
		Length: afterOpen + endMatch[1],
		ToolCall: &XmlToolCall{
			ID:   nextXMLToolCallID("toolu_xml_", callIndex),
			Name: startMatch[1],
			Args: toInterfaceMap(args),
		},
	}
}

func parseToolCallTag(rest string, callIndex int) *Consumed {
	endMatch := xmlToolCallEndPattern.FindStringSubmatchIndex(rest)
	if endMatch == nil {
		return nil
	}

	innerJson := strings.TrimSpace(rest[len("<tool_call>"):endMatch[0]])
	length := endMatch[0] + len("</tool_call>")

	var parsed map[string]any
	if err := json.Unmarshal([]byte(innerJson), &parsed); err != nil {
		return &Consumed{Length: length, Passthrough: rest[:length]}
	}

	name := ""
	if n, ok := parsed["name"].(string); ok {
		name = n
	} else if n, ok := parsed["tool_name"].(string); ok {
		name = n
	}

	rawArgs := parsed["arguments"]
	if rawArgs == nil {
		rawArgs = parsed["args"]
	}
	if rawArgs == nil {
		rawArgs = parsed["parameters"]
	}

	var args map[string]any
	if s, ok := rawArgs.(string); ok {
		_ = json.Unmarshal([]byte(s), &args)
	} else if m, ok := rawArgs.(map[string]any); ok {
		args = m
	} else {
		args = make(map[string]any)
	}

	if name == "" {
		return &Consumed{Length: length, Passthrough: rest[:length]}
	}

	return &Consumed{
		Length: length,
		ToolCall: &XmlToolCall{
			ID:   nextXMLToolCallID("toolu_txt_", callIndex),
			Name: name,
			Args: args,
		},
	}
}

func findJsonObjectEnd(text string) int {
	depth := 0
	inString := false
	escape := false
	for i := 0; i < len(text); i++ {
		c := text[i]
		if escape {
			escape = false
		} else if c == '\\' && inString {
			escape = true
		} else if c == '"' {
			inString = !inString
		} else if !inString && c == '{' {
			depth++
		} else if !inString && c == '}' {
			depth--
			if depth == 0 {
				return i + 1
			}
		}
	}
	return -1
}

func parseToolCallText(rest string, startMatch []string, callIndex int) *Consumed {
	afterPrefix := rest[len(startMatch[0]):]
	jsonEnd := findJsonObjectEnd(afterPrefix)
	if jsonEnd == -1 {
		return nil
	}
	length := len(startMatch[0]) + jsonEnd

	argsStr := afterPrefix[:jsonEnd]
	var args map[string]any
	if err := json.Unmarshal([]byte(argsStr), &args); err != nil {
		return &Consumed{Length: length, Passthrough: rest[:length]}
	}

	return &Consumed{
		Length: length,
		ToolCall: &XmlToolCall{
			ID:   nextXMLToolCallID("toolu_txt_", callIndex),
			Name: startMatch[1],
			Args: args,
		},
	}
}

func consumeCandidate(candidate *ToolCallCandidate, rest string, callIndex int) *Consumed {
	switch candidate.Type {
	case "invoke":
		return parseInvokeBlock(rest, candidate.Match, callIndex)
	case "tool_call_tag":
		return parseToolCallTag(rest, callIndex)
	case "tool_call_text":
		return parseToolCallText(rest, candidate.Match, callIndex)
	}
	return nil
}

var xmlOpeningMarkers = []string{
	"<invoke",
	"<tool_call>",
	"TOOL_CALL ",
}

func trailingMarkerPrefixLen(text string) int {
	maxKeep := 0
	for _, marker := range xmlOpeningMarkers {
		limit := min(len(marker)-1, len(text))
		for n := limit; n > maxKeep; n-- {
			if strings.HasSuffix(text, marker[:n]) {
				maxKeep = n
				break
			}
		}
	}
	return maxKeep
}

func ExtractXmlInvokeBlocks(text string, state *XmlInvokeState) (cleaned string, toolCalls []XmlToolCall) {
	toolCalls = make([]XmlToolCall, 0)
	remaining := state.XmlInvokeBuffer + text
	state.XmlInvokeBuffer = ""
	cleaned = ""

	for len(remaining) > 0 {
		first := findEarliestCandidate(remaining)
		if first == nil {
			keep := trailingMarkerPrefixLen(remaining)
			if keep > 0 {
				cleaned += remaining[:len(remaining)-keep]
				state.XmlInvokeBuffer = remaining[len(remaining)-keep:]
			} else {
				cleaned += remaining
			}
			break
		}
		cleaned += remaining[:first.Index]
		rest := remaining[first.Index:]
		consumed := consumeCandidate(first, rest, len(toolCalls))
		if consumed == nil {
			state.XmlInvokeBuffer = rest
			break
		}
		if consumed.Passthrough != "" {
			cleaned += consumed.Passthrough
		}
		if consumed.ToolCall != nil {
			toolCalls = append(toolCalls, *consumed.ToolCall)
		}
		remaining = rest[consumed.Length:]
	}

	return cleaned, toolCalls
}

func toInterfaceMap(m map[string]string) map[string]any {
	result := make(map[string]any, len(m))
	for k, v := range m {
		result[k] = v
	}
	return result
}

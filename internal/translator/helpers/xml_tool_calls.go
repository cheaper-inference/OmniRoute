package helpers

import (
	"encoding/json"
	"regexp"
	"strings"
	"time"
)

type XmlToolCall struct {
	ID   string
	Name string
	Args map[string]interface{}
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
	endPattern := regexp.MustCompile(`</invoke>`)
	endMatch := endPattern.FindStringSubmatchIndex(rest)
	if endMatch == nil {
		return nil
	}

	innerXml := rest[len(startMatch[0]):endMatch[0]]
	args := make(map[string]string)

	paramRegex := regexp.MustCompile(`<parameter\s+name="([^"]*)"[^>]*>([\s\S]*?)<\/parameter>`)
	matches := paramRegex.FindAllStringSubmatch(innerXml, -1)
	for _, m := range matches {
		if len(m) >= 3 {
			args[m[1]] = strings.TrimSpace(m[2])
		}
	}

	return &Consumed{
		Length: endMatch[0] + endMatch[1],
		ToolCall: &XmlToolCall{
			ID:   "toolu_xml_" + time.Now().Format("20060102150405") + "_" + string(rune('0'+callIndex%10)),
			Name: startMatch[1],
			Args: toInterfaceMap(args),
		},
	}
}

func parseToolCallTag(rest string, callIndex int) *Consumed {
	endPattern := regexp.MustCompile(`</tool_call>`)
	endMatch := endPattern.FindStringSubmatchIndex(rest)
	if endMatch == nil {
		return nil
	}

	innerJson := strings.TrimSpace(rest[len("<tool_call>"):endMatch[0]])
	length := endMatch[0] + len("</tool_call>")

	var parsed map[string]interface{}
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

	var args map[string]interface{}
	if s, ok := rawArgs.(string); ok {
		json.Unmarshal([]byte(s), &args)
	} else if m, ok := rawArgs.(map[string]interface{}); ok {
		args = m
	} else {
		args = make(map[string]interface{})
	}

	if name == "" {
		return &Consumed{Length: length, Passthrough: rest[:length]}
	}

	return &Consumed{
		Length: length,
		ToolCall: &XmlToolCall{
			ID:   "toolu_txt_" + time.Now().Format("20060102150405") + "_" + string(rune('0'+callIndex%10)),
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
	var args map[string]interface{}
	if err := json.Unmarshal([]byte(argsStr), &args); err != nil {
		return &Consumed{Length: length, Passthrough: rest[:length]}
	}

	return &Consumed{
		Length: length,
		ToolCall: &XmlToolCall{
			ID:   "toolu_txt_" + time.Now().Format("20060102150405") + "_" + string(rune('0'+callIndex%10)),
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

func ExtractXmlInvokeBlocks(text string, state *XmlInvokeState) (cleaned string, toolCalls []XmlToolCall) {
	toolCalls = make([]XmlToolCall, 0)
	remaining := state.XmlInvokeBuffer + text
	state.XmlInvokeBuffer = ""
	cleaned = ""

	for len(remaining) > 0 {
		first := findEarliestCandidate(remaining)
		if first == nil {
			cleaned += remaining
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

func toInterfaceMap(m map[string]string) map[string]interface{} {
	result := make(map[string]interface{}, len(m))
	for k, v := range m {
		result[k] = v
	}
	return result
}

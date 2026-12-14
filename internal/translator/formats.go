package translator

// Format identifiers — kept in sync with open-sse/translator/formats.ts
const (
	FormatOpenAI          = "openai"
	FormatOpenAIResponses = "openai-responses"
	FormatOpenAIResponse  = "openai-response"
	FormatClaude          = "claude"
	FormatGemini          = "gemini"
	FormatClova           = "clova"
	FormatCodex           = "codex"
	FormatAntigravity     = "antigravity"
	FormatKiro            = "kiro"
	FormatCursor          = "cursor"
)

// AllFormats is the list of all supported formats.
var AllFormats = []string{
	FormatOpenAI,
	FormatOpenAIResponses,
	FormatOpenAIResponse,
	FormatClaude,
	FormatGemini,
	FormatClova,
	FormatCodex,
	FormatAntigravity,
	FormatKiro,
	FormatCursor,
}

// IsValidFormat returns true if the format is known.
func IsValidFormat(format string) bool {
	for _, f := range AllFormats {
		if f == format {
			return true
		}
	}
	return false
}

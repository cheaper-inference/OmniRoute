// Package gateway provides the fusion combo strategy implementation.
package gateway

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"sync"
	"sync/atomic"
	"time"

	"golang.org/x/sync/errgroup"
)

// FusionConfig holds configuration for the fusion strategy.
type FusionConfig struct {
	MinPanel           int
	StragglerGraceMs   int64
	PanelHardTimeoutMs int64
	MaxPanel           int
}

// DefaultFusionConfig returns the default fusion configuration.
func DefaultFusionConfig() *FusionConfig {
	return &FusionConfig{
		MinPanel:           2,
		StragglerGraceMs:   8000,
		PanelHardTimeoutMs: 90000,
		MaxPanel:           40,
	}
}

// FusionModel represents a model in the fusion panel.
type FusionModel struct {
	Target        *ComboTarget
	ModelString   string
	IsExplicitJudge bool
}

// FusionPanelResult represents the result from a panel member.
type FusionPanelResult struct {
	Model        string
	Target       *ComboTarget
	Text         string
	Error        error
	TimedOut     bool
	StatusCode   int
	Response     []byte
	Reason       string
}

// FusionJudgeResult represents the result from the judge model.
type FusionJudgeResult struct {
	Response []byte
	Error    error
}

// FusionHandler handles the fusion strategy: parallel panel + judge synthesis.
type FusionHandler struct {
	config       *FusionConfig
	handleSingle HandleSingleModelFunc
	logger       FusionLogger
}

// FusionLogger defines the logging interface for fusion operations.
type FusionLogger interface {
	Info(category, message string, fields map[string]any)
	Warn(category, message string, fields map[string]any)
	Error(category, message string, fields map[string]any)
}

// noopFusionLogger is a no-op logger implementation.
type noopFusionLogger struct{}

func (noopFusionLogger) Info(category, message string, fields map[string]any) {}
func (noopFusionLogger) Warn(category, message string, fields map[string]any)  {}
func (noopFusionLogger) Error(category, message string, fields map[string]any) {}

// NewFusionHandler creates a new fusion handler.
func NewFusionHandler(config *FusionConfig, handleSingle HandleSingleModelFunc, logger FusionLogger) *FusionHandler {
	if config == nil {
		config = DefaultFusionConfig()
	}
	if logger == nil {
		logger = noopFusionLogger{}
	}
	return &FusionHandler{
		config:       config,
		handleSingle: handleSingle,
		logger:       logger,
	}
}

// HandleFusionChat executes the fusion strategy.
// It fans out to all panel models in parallel, then uses a judge model to synthesize the final answer.
func (fh *FusionHandler) HandleFusionChat(
	ctx context.Context,
	body []byte,
	models []FusionModel,
	comboName string,
	judgeModel string,
	judgeTarget *ComboTarget,
	perTargetAdmission func(context.Context, *ComboTarget, []byte) (bool, error),
) ([]byte, error) {
	panel := fh.filterValidModels(models)
	if len(panel) == 0 {
		return nil, errors.New("fusion combo has no models")
	}

	// Single model fusion - just answer directly
	if len(panel) == 1 {
		fh.logger.Info("FUSION", fmt.Sprintf(`Combo "%s" has only 1 model — answering directly`, comboName), nil)
		return fh.dispatchModel(ctx, body, panel[0])
	}

	// Check max panel size
	maxPanel := fh.config.MaxPanel
	if len(panel) > maxPanel {
		fh.logger.Warn("FUSION", fmt.Sprintf(`Combo "%s" panel=%d exceeds maxPanel=%d — rejecting before fan-out`, comboName, len(panel), maxPanel), nil)
		return nil, fmt.Errorf("fusion panel too large (%d models, max %d)", len(panel), maxPanel)
	}

	// Per-target admission check (lane-aware)
	panelToDispatch := panel
	if perTargetAdmission != nil {
		admissionResults := make(chan struct {
			model     FusionModel
			admitted  bool
			err       error
		}, len(panel))

		var wg sync.WaitGroup
		for _, model := range panel {
			wg.Add(1)
			go func(m FusionModel) {
				defer wg.Done()
				admitted, err := perTargetAdmission(ctx, m.Target, body)
				admissionResults <- struct {
					model     FusionModel
					admitted  bool
					err       error
				}{m, admitted, err}
			}(model)
		}
		wg.Wait()
		close(admissionResults)

		var admitted []FusionModel
		var dropped []string
		for result := range admissionResults {
			if result.err != nil {
				fh.logger.Warn("FUSION", fmt.Sprintf("Admission check failed for %s: %v", result.model.ModelString, result.err), nil)
				dropped = append(dropped, result.model.ModelString)
				continue
			}
			if result.admitted {
				admitted = append(admitted, result.model)
			} else {
				dropped = append(dropped, result.model.ModelString)
			}
		}

		if len(dropped) > 0 {
			fh.logger.Info("FUSION", fmt.Sprintf("Skipping %d panel member(s) — admission lane full: %v", len(dropped), dropped), nil)
		}

		panelToDispatch = admitted
		if len(panelToDispatch) == 0 {
			fh.logger.Warn("FUSION", "All panel members skipped by admission lanes — nothing to fan out", nil)
			return nil, errors.New("all fusion panel members were skipped by admission lanes")
		}
	} else {
		fh.logger.Info("FUSION", "No admission check provided, skipping", nil)
	}

	// Determine minPanel (at least 1, at most panel size)
	minPanel := fh.config.MinPanel
	if minPanel < 1 {
		minPanel = 1
	}
	if minPanel > len(panelToDispatch) {
		minPanel = len(panelToDispatch)
	}

	// Determine judge model
	hasExplicitJudge := judgeModel != "" && judgeModel != "auto"
	var explicitJudge *FusionModel
	if hasExplicitJudge {
		if judgeTarget != nil {
			explicitJudge = &FusionModel{Target: judgeTarget, ModelString: judgeModel, IsExplicitJudge: true}
		} else {
			explicitJudge = &FusionModel{ModelString: judgeModel, IsExplicitJudge: true}
		}
	}

	// Judge fallback: prefer first surviving panel member
	judge := fh.resolveJudge(panel, panelToDispatch, explicitJudge)

	// Check if request is tool-bearing (has tools and tool_choice != "none")
	isToolBearing := fh.isToolBearingRequest(body)
	if isToolBearing {
		fh.logger.Info("FUSION", fmt.Sprintf(`Combo "%s" received a tool-bearing request — bypassing panel synthesis, routing directly to %s with tools intact`, comboName, judge.ModelString), nil)
		return fh.dispatchModel(ctx, body, judge)
	}

	// Strip tools and force non-streaming for panel
	panelBody := fh.stripToolsAndForceNonStreaming(body)

	// Fan out to panel members in parallel
	fh.logger.Info("FUSION", fmt.Sprintf(`Combo "%s" | panel=%d [%v] | judge=%s | quorum=%d`, comboName, len(panelToDispatch), fh.modelStrings(panelToDispatch), judge.ModelString, minPanel), nil)

	t0 := time.Now()
	panelResults := fh.collectPanel(ctx, panelToDispatch, panelBody, minPanel)
	fh.logger.Info("FUSION", fmt.Sprintf("fan-out collected in %dms", time.Since(t0).Milliseconds()), nil)

	// Collect successful answers and failures
	answers, failures := fh.processPanelResults(panelToDispatch, panelResults)

	// Degrade gracefully
	if len(answers) == 0 {
		detail := fh.formatFailures(failures)
		fh.logger.Warn("FUSION", fmt.Sprintf("No live models: %s", detail), nil)
		return nil, fmt.Errorf("all fusion panel models failed: %s", detail)
	}

	if len(answers) == 1 && !hasExplicitJudge {
		// No explicit judge configured, and only one survivor - answer directly
		fh.logger.Info("FUSION", fmt.Sprintf("Only %s succeeded — answering directly (no fusion)", answers[0].Model), nil)
		return fh.dispatchModel(ctx, body, FusionModel{Target: answers[0].Target, ModelString: answers[0].Model})
	}

	// Resolve effective judge (survivor if no explicit judge)
	effectiveJudge := fh.resolveEffectiveJudge(panel, answers, explicitJudge, judge)

	if len(answers) == 1 && hasExplicitJudge {
		fh.logger.Info("FUSION", fmt.Sprintf("Only %s succeeded — judging single answer with %s", answers[0].Model, effectiveJudge.ModelString), nil)
	}

	// Judge analyzes and synthesizes final answer
	judgeBody := fh.buildJudgeRequest(body, answers)
	fh.logger.Info("FUSION", fmt.Sprintf("Judging %d answers with %s", len(answers), effectiveJudge.ModelString), nil)

	return fh.dispatchModel(ctx, judgeBody, effectiveJudge)
}

// filterValidModels filters out nil models.
func (fh *FusionHandler) filterValidModels(models []FusionModel) []FusionModel {
	var result []FusionModel
	for _, m := range models {
		if m.Target != nil || m.ModelString != "" {
			result = append(result, m)
		}
	}
	return result
}

// modelStrings returns the model strings for logging.
func (fh *FusionHandler) modelStrings(models []FusionModel) []string {
	result := make([]string, len(models))
	for i, m := range models {
		result[i] = m.ModelString
	}
	return result
}

// resolveJudge determines the judge model to use.
func (fh *FusionHandler) resolveJudge(originalPanel, survivingPanel []FusionModel, explicitJudge *FusionModel) FusionModel {
	if explicitJudge != nil {
		return *explicitJudge
	}
	// Default to first panel member
	if len(survivingPanel) > 0 {
		return survivingPanel[0]
	}
	if len(originalPanel) > 0 {
		return originalPanel[0]
	}
	return FusionModel{ModelString: "unknown"}
}

// resolveEffectiveJudge resolves the actual judge that will run synthesis.
func (fh *FusionHandler) resolveEffectiveJudge(originalPanel []FusionModel, answers []FusionPanelResult, explicitJudge *FusionModel, defaultJudge FusionModel) FusionModel {
	if explicitJudge != nil {
		return *explicitJudge
	}
	// Prefer original panel[0] if it survived
	for _, ans := range answers {
		if len(originalPanel) > 0 && ans.Target == originalPanel[0].Target {
			return FusionModel{Target: ans.Target, ModelString: ans.Model}
		}
	}
	// Otherwise use first survivor
	if len(answers) > 0 {
		return FusionModel{Target: answers[0].Target, ModelString: answers[0].Model}
	}
	return defaultJudge
}

// isToolBearingRequest checks if the request has tools and tool_choice != "none".
func (fh *FusionHandler) isToolBearingRequest(body []byte) bool {
	var req map[string]any
	if err := json.Unmarshal(body, &req); err != nil {
		return false
	}
	tools, hasTools := req["tools"].([]any)
	if !hasTools || len(tools) == 0 {
		return false
	}
	toolChoice := req["tool_choice"]
	if toolChoice == "none" {
		return false
	}
	return true
}

// stripToolsAndForceNonStreaming removes tools and forces stream=false.
func (fh *FusionHandler) stripToolsAndForceNonStreaming(body []byte) []byte {
	var req map[string]any
	if err := json.Unmarshal(body, &req); err != nil {
		return body
	}
	delete(req, "tools")
	delete(req, "tool_choice")
	req["stream"] = false
	result, _ := json.Marshal(req)
	return result
}

// collectPanel fans out to panel members and collects results with quorum-grace.
func (fh *FusionHandler) collectPanel(
	ctx context.Context,
	panel []FusionModel,
	body []byte,
	minPanel int,
) []FusionPanelResult {
	results := make([]FusionPanelResult, len(panel))
	var mu sync.Mutex
	var settled int32
	var okCount int32
	finished := false
	var graceTimer *time.Timer
	var hardTimer *time.Timer

	// Use a done channel to signal completion
	done := make(chan struct{})

	// Create hardTimer with a wrapper that uses the mutex
	mu.Lock()
	hardTimer = time.AfterFunc(time.Duration(fh.config.PanelHardTimeoutMs)*time.Millisecond, func() {
		mu.Lock()
		defer mu.Unlock()
		if finished {
			return
		}
		finished = true
		if hardTimer != nil {
			hardTimer.Stop()
		}
		if graceTimer != nil {
			graceTimer.Stop()
		}
		close(done)
	})
	mu.Unlock()

	eg, egCtx := errgroup.WithContext(ctx)
	for i, model := range panel {
		i, model := i, model // capture loop variables
		eg.Go(func() error {
			// Dispatch with timeout
			resp, err := fh.dispatchModelWithTimeout(egCtx, body, model, time.Duration(fh.config.PanelHardTimeoutMs)*time.Millisecond)

			mu.Lock()
			results[i] = FusionPanelResult{
				Model:    model.ModelString,
				Target:   model.Target,
				Response: resp,
			}
			atomic.AddInt32(&settled, 1)
			if err != nil {
				results[i].Error = err
				if errors.Is(err, context.DeadlineExceeded) || errors.Is(err, context.Canceled) {
					results[i].TimedOut = true
				}
			} else {
				atomic.AddInt32(&okCount, 1)
			}

			// Check inside mutex to avoid race on graceTimer
			shouldStartGrace := int(atomic.LoadInt32(&okCount)) >= minPanel && graceTimer == nil && !finished
			allSettled := int(atomic.LoadInt32(&settled)) == len(panel)
			mu.Unlock()

			if shouldStartGrace {
				mu.Lock()
				if graceTimer == nil && !finished {
					graceTimer = time.AfterFunc(time.Duration(fh.config.StragglerGraceMs)*time.Millisecond, func() {
						mu.Lock()
						defer mu.Unlock()
						if finished {
							return
						}
						finished = true
						if hardTimer != nil {
							hardTimer.Stop()
						}
						if graceTimer != nil {
							graceTimer.Stop()
						}
						close(done)
					})
				}
				mu.Unlock()
			}

			if allSettled {
				mu.Lock()
				if !finished {
					finished = true
						if hardTimer != nil {
							hardTimer.Stop()
						}
						if graceTimer != nil {
							graceTimer.Stop()
						}
						close(done)
					}
					mu.Unlock()
			}
			return nil
		})
	}
	_ = eg.Wait() // Wait for all goroutines (finish() will be called)
		<-done // Wait for completion signal

	return results
}

// dispatchModelWithTimeout dispatches a model with a timeout.
func (fh *FusionHandler) dispatchModelWithTimeout(ctx context.Context, body []byte, model FusionModel, timeout time.Duration) ([]byte, error) {
	ctx, cancel := context.WithTimeout(ctx, timeout)
	defer cancel()

	type result struct {
		data []byte
		err  error
	}
	ch := make(chan result, 1)
	go func() {
		data, err := fh.dispatchModel(ctx, body, model)
		ch <- result{data, err}
	}()

	select {
	case r := <-ch:
		return r.data, r.err
	case <-ctx.Done():
		return nil, ctx.Err()
	}
}

// dispatchModel dispatches a request to a single model.
func (fh *FusionHandler) dispatchModel(ctx context.Context, body []byte, model FusionModel) ([]byte, error) {
	if model.Target != nil {
		return fh.handleSingle(ctx, model.Target, body)
	}
	// For string-only models, we need a target - create a minimal one
	target := &ComboTarget{
		Provider: "unknown",
		Model:    model.ModelString,
	}
	return fh.handleSingle(ctx, target, body)
}

// processPanelResults processes the panel results into answers and failures.
func (fh *FusionHandler) processPanelResults(panel []FusionModel, results []FusionPanelResult) ([]FusionPanelResult, []FusionPanelResult) {
	var answers []FusionPanelResult
	var failures []FusionPanelResult

	for i, res := range results {
		model := panel[i].ModelString

		if res.TimedOut {
			fh.logger.Warn("FUSION", fmt.Sprintf("Panel %s timed out", model), nil)
			res.Reason = "timeout"
			failures = append(failures, res)
			continue
		}

		if res.Error != nil {
			fh.logger.Warn("FUSION", fmt.Sprintf("Panel %s threw: %v", model, res.Error), nil)
			res.Reason = "threw"
			failures = append(failures, res)
			continue
		}

		// Try to extract text from response
		text := fh.extractPanelText(res.Response)
		if text == "" {
			fh.logger.Warn("FUSION", fmt.Sprintf("Panel %s returned empty content", model), nil)
			res.Reason = "empty_content"
			failures = append(failures, res)
			continue
		}

		res.Text = text
		fh.logger.Info("FUSION", fmt.Sprintf("Panel %s ok (%d chars)", model, len(text)), nil)
		answers = append(answers, res)
	}

	return answers, failures
}

// extractPanelText extracts assistant text from a completion response.
func (fh *FusionHandler) extractPanelText(response []byte) string {
	var jsonResp map[string]any
	if err := json.Unmarshal(response, &jsonResp); err != nil {
		return ""
	}

	// OpenAI chat completion
	if choices, ok := jsonResp["choices"].([]any); ok && len(choices) > 0 {
		if choice, ok := choices[0].(map[string]any); ok {
			if msg, ok := choice["message"].(map[string]any); ok {
				if content, ok := msg["content"].(string); ok && content != "" {
					return content
				}
			}
			if delta, ok := choice["delta"].(map[string]any); ok {
				if content, ok := delta["content"].(string); ok && content != "" {
					return content
				}
			}
			if text, ok := choice["text"].(string); ok && text != "" {
				return text
			}
		}
	}

	// Claude messages
	if content, ok := jsonResp["content"]; ok {
		if text := fh.extractTextContent(content); text != "" {
			return text
		}
	}

	// Gemini
	if candidates, ok := jsonResp["candidates"].([]any); ok && len(candidates) > 0 {
		if cand, ok := candidates[0].(map[string]any); ok {
			if content, ok := cand["content"].(map[string]any); ok {
				if parts, ok := content["parts"].([]any); ok {
					var text string
					for _, part := range parts {
						if p, ok := part.(map[string]any); ok {
							if t, ok := p["text"].(string); ok {
								text += t
							}
						}
					}
					if text != "" {
						return text
					}
				}
			}
		}
	}

	// OpenAI Responses API
	if output, ok := jsonResp["output"].([]any); ok {
		var text string
		for _, o := range output {
			if obj, ok := o.(map[string]any); ok {
				if content, ok := obj["content"].([]any); ok {
					for _, c := range content {
						if cObj, ok := c.(map[string]any); ok {
							if t, ok := cObj["text"].(string); ok {
								text += t
							}
						}
					}
				}
			}
		}
		if text != "" {
			return text
		}
	}

	return ""
}

// extractTextContent extracts text from various content formats.
func (fh *FusionHandler) extractTextContent(content any) string {
	switch c := content.(type) {
	case string:
		return c
	case []any:
		var text string
		for _, item := range c {
			if m, ok := item.(map[string]any); ok {
				if m["type"] == "text" {
					if t, ok := m["text"].(string); ok {
						text += t
					}
				}
			}
		}
		return text
	default:
		return ""
	}
}

// buildJudgeRequest builds the request for the judge model.
func (fh *FusionHandler) buildJudgeRequest(originalBody []byte, answers []FusionPanelResult) []byte {
	// Build judge prompt
	prompt := fh.buildJudgePrompt(answers)

	// Append as user turn to original body
	var req map[string]any
	if err := json.Unmarshal(originalBody, &req); err != nil {
		// Fallback: just send the prompt
		return []byte(fmt.Sprintf(`{"messages":[{"role":"user","content":%q}]}`, prompt))
	}

	judgeBody := fh.appendUserTurn(req, prompt)
	result, _ := json.Marshal(judgeBody)
	return result
}

// appendUserTurn appends a user turn to the request.
func (fh *FusionHandler) appendUserTurn(body map[string]any, text string) map[string]any {
	next := make(map[string]any)
	for k, v := range body {
		next[k] = v
	}

	if messages, ok := body["messages"].([]any); ok {
		newMessages := make([]any, len(messages)+1)
		copy(newMessages, messages)
		newMessages[len(messages)] = map[string]any{"role": "user", "content": text}
		next["messages"] = newMessages
	} else if input, ok := body["input"].([]any); ok {
		newInput := make([]any, len(input)+1)
		copy(newInput, input)
		newInput[len(input)] = map[string]any{"role": "user", "content": text}
		next["input"] = newInput
	} else if contents, ok := body["contents"].([]any); ok {
		newContents := make([]any, len(contents)+1)
		copy(newContents, contents)
		newContents[len(contents)] = map[string]any{"role": "user", "parts": []any{map[string]any{"text": text}}}
		next["contents"] = newContents
	} else if inputStr, ok := body["input"].(string); ok {
		next["input"] = []any{
			map[string]any{"role": "user", "content": inputStr},
			map[string]any{"role": "user", "content": text},
		}
	} else {
		next["messages"] = []any{map[string]any{"role": "user", "content": text}}
	}

	return next
}

// buildJudgePrompt builds the judge synthesis prompt.
func (fh *FusionHandler) buildJudgePrompt(answers []FusionPanelResult) string {
	panel := ""
	for i, ans := range answers {
		panel += fmt.Sprintf("[Source %d]\n%s\n\n", i+1, ans.Text)
	}

	return fmt.Sprintf(`You are the JUDGE in a model-fusion panel. %d expert models independently answered the user's most recent request. Their responses are below, anonymized by source.

Do NOT mention that multiple models were used, and do NOT refer to the sources. Produce ONE authoritative final answer addressed directly to the user.

First, internally analyze the panel along these dimensions: consensus (points most sources agree on — usually higher-confidence, but NOT automatically correct), contradictions (where they disagree — resolve with your own judgment), partial coverage, unique insights only one source surfaced, and blind spots every source missed.

You are not a vote-counter, and the panel is not a ceiling — treat it as strong evidence, not as the limit of what you may say. Apply your OWN reasoning and knowledge as a full participant: if the consensus is wrong, incomplete, or outdated, override it and state what is correct; if every source missed something you know, add it; if a lone source is right against the majority, side with it. Do not water down a correct answer to match panel agreement. The only hard limit is honesty — do not assert facts you are not confident about.

Then write the best possible final answer — more complete and correct than any single response, and than the panel as a whole — with no filler.

=== PANEL RESPONSES ===
%s=== END PANEL RESPONSES ===

Now write the final answer to the user's original request.`, len(answers), panel)
}

// formatFailures formats failures for error messages.
func (fh *FusionHandler) formatFailures(failures []FusionPanelResult) string {
	if len(failures) == 0 {
		return "unknown"
	}
	parts := make([]string, len(failures))
	for i, f := range failures {
		reason := f.Reason
		if reason == "" {
			if f.TimedOut {
				reason = "timeout"
			} else if f.Error != nil {
				reason = "error"
			} else if f.StatusCode > 0 {
				reason = fmt.Sprintf("status_%d", f.StatusCode)
			} else {
				reason = "unknown"
			}
		}
		parts[i] = fmt.Sprintf("%s=%s", f.Model, reason)
	}
	return fmt.Sprintf("%v", parts)
}

// FusionPanelResult extensions for error details
type fusionPanelResultExt struct {
	FusionPanelResult
	Reason string
}

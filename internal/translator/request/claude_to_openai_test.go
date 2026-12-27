package request

import (
	"testing"
)

func TestClaudeToOpenAI_DocumentPayloadsPreserved(t *testing.T) {
	body := map[string]any{
		"messages": []any{
			map[string]any{
				"role": "user",
				"content": []any{
					map[string]any{"type": "text", "text": "review these"},
					map[string]any{
						"type":  "document",
						"title": "spec.pdf",
						"source": map[string]any{
							"type":       "base64",
							"media_type": "application/pdf",
							"data":       "JVBERi0xLjQ=",
						},
					},
					map[string]any{
						"type": "document",
						"source": map[string]any{
							"type": "base64",
							"data": "QUJD",
						},
					},
					map[string]any{
						"type":  "document",
						"title": "Notes",
						"source": map[string]any{
							"type":       "text",
							"media_type": "text/plain",
							"data":       "plain text body",
						},
					},
					map[string]any{
						"type":  "document",
						"title": "Report",
						"source": map[string]any{
							"type": "url",
							"url":  "https://example.com/report.pdf",
						},
					},
				},
			},
		},
	}

	res, err := claudeToOpenAIRequest("gpt-4o", body, false, nil)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	msgs := res["messages"].([]any)
	content := msgs[0].(map[string]any)["content"].([]any)
	if len(content) != 5 {
		t.Fatalf("len(content) = %d, want 5: %#v", len(content), content)
	}

	p1 := content[1].(map[string]any)
	file1 := p1["file"].(map[string]any)
	if p1["type"] != "file" || file1["file_data"] != "data:application/pdf;base64,JVBERi0xLjQ=" || file1["filename"] != "spec.pdf" {
		t.Fatalf("unexpected base64 titled document part: %#v", p1)
	}

	p2 := content[2].(map[string]any)
	file2 := p2["file"].(map[string]any)
	if p2["type"] != "file" || file2["file_data"] != "data:application/pdf;base64,QUJD" {
		t.Fatalf("unexpected base64 untitled document part: %#v", p2)
	}
	if _, hasFilename := file2["filename"]; hasFilename {
		t.Fatalf("expected untitled document not to set filename, got %#v", file2)
	}

	p3 := content[3].(map[string]any)
	if p3["type"] != "text" || p3["text"] != "[Notes]\nplain text body" {
		t.Fatalf("unexpected text document part: %#v", p3)
	}

	p4 := content[4].(map[string]any)
	if p4["type"] != "text" || p4["text"] != "[Document: Report] https://example.com/report.pdf" {
		t.Fatalf("unexpected url document part: %#v", p4)
	}

	t.Run("cheaperinference preserves url documents as file parts", func(t *testing.T) {
		resCinf, err := claudeToOpenAIRequest("gpt-4o", body, false, map[string]any{"_provider": "cheaperinference"})
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		cinfContent := resCinf["messages"].([]any)[0].(map[string]any)["content"].([]any)
		docPart := cinfContent[4].(map[string]any)
		fileMap := docPart["file"].(map[string]any)
		if docPart["type"] != "file" || fileMap["file_data"] != "https://example.com/report.pdf" || fileMap["filename"] != "Report.pdf" {
			t.Fatalf("unexpected cheaperinference url document part: %#v", docPart)
		}
	})
}

func TestClaudeToGemini_DocumentPayloadsPreserved(t *testing.T) {
	body := map[string]any{
		"messages": []any{
			map[string]any{
				"role": "user",
				"content": []any{
					map[string]any{
						"type": "document",
						"source": map[string]any{
							"type":       "base64",
							"media_type": "application/pdf",
							"data":       "JVBERi0xLjQ=",
						},
					},
					map[string]any{
						"type": "document",
						"source": map[string]any{
							"type": "url",
							"url":  "https://example.com/report.pdf",
						},
					},
					map[string]any{
						"type": "document",
						"source": map[string]any{
							"type": "url",
							"url":  "http://insecure.example.com/report.pdf",
						},
					},
					map[string]any{
						"type": "document",
						"source": map[string]any{
							"type": "text",
							"data": "inline plain text doc",
						},
					},
				},
			},
		},
	}

	res, err := claudeToGeminiRequest("gemini-2.5-pro", body, false, nil)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	parts := res["contents"].([]any)[0].(map[string]any)["parts"].([]any)
	if len(parts) != 3 {
		t.Fatalf("len(parts) = %d, want 3 (base64 + https url + text; http dropped): %#v", len(parts), parts)
	}
	inlineData := parts[0].(map[string]any)["inlineData"].(map[string]any)
	if inlineData["mimeType"] != "application/pdf" || inlineData["data"] != "JVBERi0xLjQ=" {
		t.Fatalf("unexpected inlineData: %#v", inlineData)
	}
	fileData := parts[1].(map[string]any)["fileData"].(map[string]any)
	if fileData["fileUri"] != "https://example.com/report.pdf" || fileData["mimeType"] != "application/pdf" {
		t.Fatalf("unexpected fileData: %#v", fileData)
	}
	if parts[2].(map[string]any)["text"] != "inline plain text doc" {
		t.Fatalf("unexpected text document part: %#v", parts[2])
	}
}

func TestClaudeToOpenAI_ToolResultRetainsImageAndDocumentAttachments(t *testing.T) {
	t.Run("mixed text, images, and documents lift media into following user turn", func(t *testing.T) {
		body := map[string]any{
			"messages": []any{
				map[string]any{
					"role": "assistant",
					"content": []any{
						map[string]any{"type": "tool_use", "id": "toolu_1", "name": "read_file", "input": map[string]any{"path": "a"}},
					},
				},
				map[string]any{
					"role": "user",
					"content": []any{
						map[string]any{
							"type":        "tool_result",
							"tool_use_id": "toolu_1",
							"content": []any{
								map[string]any{"type": "text", "text": "loaded file"},
								map[string]any{
									"type": "image",
									"source": map[string]any{
										"type":       "base64",
										"media_type": "image/png",
										"data":       "QUJD",
									},
								},
								map[string]any{
									"type": "image",
									"source": map[string]any{
										"type": "url",
										"url":  "https://cdn.example.com/shot.png",
									},
								},
								map[string]any{
									"type":  "document",
									"title": "manual.pdf",
									"source": map[string]any{
										"type":       "base64",
										"media_type": "application/pdf",
										"data":       "JVBERg==",
									},
								},
								map[string]any{
									"type": "document",
									"source": map[string]any{
										"type": "text",
										"data": "text appendix",
									},
								},
							},
						},
					},
				},
			},
		}

		res, err := claudeToOpenAIRequest("gpt-4o", body, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		msgs := res["messages"].([]any)
		if len(msgs) != 3 {
			t.Fatalf("len(messages) = %d, want 3 (assistant + tool + lifted user): %#v", len(msgs), msgs)
		}
		toolMsg := msgs[1].(map[string]any)
		if toolMsg["role"] != "tool" || toolMsg["tool_call_id"] != "toolu_1" || toolMsg["content"] != "loaded file\ntext appendix" {
			t.Fatalf("unexpected tool message: %#v", toolMsg)
		}
		userMsg := msgs[2].(map[string]any)
		if userMsg["role"] != "user" {
			t.Fatalf("expected role=user for lifted attachments, got %#v", userMsg)
		}
		userContent := userMsg["content"].([]any)
		if len(userContent) != 3 {
			t.Fatalf("len(userContent) = %d, want 3 (2 images + 1 file): %#v", len(userContent), userContent)
		}
		if userContent[0].(map[string]any)["image_url"].(map[string]any)["url"] != "data:image/png;base64,QUJD" {
			t.Fatalf("unexpected lifted base64 image: %#v", userContent[0])
		}
		if userContent[1].(map[string]any)["image_url"].(map[string]any)["url"] != "https://cdn.example.com/shot.png" {
			t.Fatalf("unexpected lifted url image: %#v", userContent[1])
		}
		docFile := userContent[2].(map[string]any)["file"].(map[string]any)
		if userContent[2].(map[string]any)["type"] != "file" || docFile["file_data"] != "data:application/pdf;base64,JVBERg==" || docFile["filename"] != "manual.pdf" {
			t.Fatalf("unexpected lifted document: %#v", userContent[2])
		}
	})

	t.Run("image-only and document-only tool_results emit descriptive placeholders", func(t *testing.T) {
		body := map[string]any{
			"messages": []any{
				map[string]any{
					"role": "assistant",
					"content": []any{
						map[string]any{"type": "tool_use", "id": "t1", "name": "screenshot", "input": map[string]any{}},
						map[string]any{"type": "tool_use", "id": "t2", "name": "fetch_pdf", "input": map[string]any{}},
					},
				},
				map[string]any{
					"role": "user",
					"content": []any{
						map[string]any{
							"type":        "tool_result",
							"tool_use_id": "t1",
							"content": []any{
								map[string]any{
									"type":   "image",
									"source": map[string]any{"type": "base64", "media_type": "image/png", "data": "QUJD"},
								},
							},
						},
						map[string]any{
							"type":        "tool_result",
							"tool_use_id": "t2",
							"content": []any{
								map[string]any{
									"type":   "document",
									"source": map[string]any{"type": "base64", "media_type": "application/pdf", "data": "JVBERg=="},
								},
							},
						},
					},
				},
			},
		}

		res, err := claudeToOpenAIRequest("gpt-4o", body, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		msgs := res["messages"].([]any)
		if len(msgs) != 4 {
			t.Fatalf("len(messages) = %d, want 4: %#v", len(msgs), msgs)
		}
		if msgs[1].(map[string]any)["content"] != "[tool returned an image; see attached]" {
			t.Fatalf("unexpected image-only tool content: %#v", msgs[1])
		}
		if msgs[2].(map[string]any)["content"] != "[tool returned a document; see attached]" {
			t.Fatalf("unexpected document-only tool content: %#v", msgs[2])
		}
		lifted := msgs[3].(map[string]any)["content"].([]any)
		if len(lifted) != 2 {
			t.Fatalf("expected 2 lifted attachments, got %#v", lifted)
		}
	})
}

func TestClaudeToGemini_ToolResultRetainsImageAndDocumentAttachments(t *testing.T) {
	body := map[string]any{
		"messages": []any{
			map[string]any{
				"role": "assistant",
				"content": []any{
					map[string]any{"type": "tool_use", "id": "toolu_media", "name": "inspect", "input": map[string]any{}},
				},
			},
			map[string]any{
				"role": "user",
				"content": []any{
					map[string]any{
						"type":        "tool_result",
						"tool_use_id": "toolu_media",
						"content": []any{
							map[string]any{
								"type": "image",
								"source": map[string]any{
									"type":       "base64",
									"media_type": "image/png",
									"data":       "QUJD",
								},
							},
							map[string]any{
								"type": "document",
								"source": map[string]any{
									"type": "url",
									"url":  "https://example.com/spec.pdf",
								},
							},
						},
					},
				},
			},
		},
	}

	res, err := claudeToGeminiRequest("gemini-2.5-pro", body, false, nil)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	parts := res["contents"].([]any)[1].(map[string]any)["parts"].([]any)
	if len(parts) != 3 {
		t.Fatalf("len(parts) = %d, want 3 (functionResponse + inlineData + fileData): %#v", len(parts), parts)
	}
	fr := parts[0].(map[string]any)["functionResponse"].(map[string]any)
	if fr["name"] != "inspect" {
		t.Fatalf("functionResponse.name = %#v, want inspect", fr["name"])
	}
	if fr["response"].(map[string]any)["result"] != "[tool returned an image; see attached]" {
		t.Fatalf("unexpected functionResponse.response: %#v", fr["response"])
	}
	if parts[1].(map[string]any)["inlineData"].(map[string]any)["data"] != "QUJD" {
		t.Fatalf("expected inlineData image retained, got %#v", parts[1])
	}
	if parts[2].(map[string]any)["fileData"].(map[string]any)["fileUri"] != "https://example.com/spec.pdf" {
		t.Fatalf("expected fileData document retained, got %#v", parts[2])
	}
}

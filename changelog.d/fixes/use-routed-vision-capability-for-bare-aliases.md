- **fix(vision):** Use the routed model’s vision capability for bare aliases, and keep unresolved bare models when only text-only rerouting is enabled.

Resolved bare aliases also reuse identical embedded-image captions for the same unrestricted caller on the default direct OpenAI route, without sharing captions across API keys or changing task-aware prompts.

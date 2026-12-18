# UNCENSORED AI

A premium AI chat interface with OpenRouter cloud mode and optional Ollama local mode.

## Cloud mode
Add `OPENROUTER_API_KEY` to your Vercel Environment Variables. The default model is `openrouter/free`, which routes to an available free model. You can override it with `OPENROUTER_MODEL`.

## Local mode
Local mode requires Ollama running on the same server as the Next.js app. A Vercel-hosted app cannot access your personal computer's localhost. The default model is `qwen2.5:3b`.

This is an AI application, not a newly trained foundation model. Free model availability and rate limits depend on OpenRouter and the upstream model providers.

# Architecture

One TypeScript repository. A Next.js dashboard writes to PostgreSQL; a separate worker runs slow jobs; media files stay on local disk at first.

    apps/web (planned) -> PostgreSQL <- apps/worker (planned) -> providers, FFmpeg, Remotion
    packages/core: stages, approvals, provider interfaces
    packages/db: schema

## Pipelines
- Topic: research, script, storyboard, assets, render, review, publish
- Audio: transcript, storyboard, assets, render, review, publish

Script, transcript, storyboard, assets (the preview) and final review need human approval.

## Technology
| Tool | Decision |
|---|---|
| Next.js, TypeScript, PostgreSQL | Use |
| Job queue | pg-boss (runs on PostgreSQL) |
| FFmpeg | Audio mixing, conversion |
| Remotion | Scene templates and subtitles; check its license fits you |
| n8n | Not in the core; optional later for notifications |

## Free-first provider candidates (not yet integrated or tested)
Ollama (text), Piper (speech), whisper.cpp (transcription), Wikimedia Commons and Openverse (visuals), your own licensed music and effects. Check each license. Local models need suitable hardware. Web search for research is still to be chosen.

## Phases
1. Foundation (this one)
2. Dashboard: dark theme, project management, database access
3. Audio mode: upload, transcribe, scenes, visuals, subtitles, music, preview, MP4
4. Topic mode: sources, script, storyboard, narration, then reuse phase 3
5. Publishing, after manual downloads work

Audio mode comes first because it builds the rendering path both modes share.

## Rules
Secrets only in `.env`. No deployment or paid service without approval.

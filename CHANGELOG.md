# Changelog

This public repository tracks the ChordVox community source. Older entries from the pre-rebrand upstream project were removed from the current document because they described a different product and hosted-service plan.

## [Unreleased]

### Changed

- Removed retired upstream branding from user documentation, setup scripts, environment examples, and build comments.
- Windows helper downloads now use pinned ChordVox release tags and verify the GitHub asset digest. The retired upstream fallback path was removed.
- Local transcription remains the default path. Remote transcription and AI use only a provider and API key configured by the user (BYOK).
- The unfinished hosted transcription, reasoning, usage, billing, and trial routes are disabled and stale hosted settings migrate to BYOK or local mode.
- Onboarding no longer switches signed-in users into a hosted mode; every user configures local or BYOK processing before activation.

### Fixed

- Troubleshooting, local Whisper setup, debug, Windows, cleanup, and historical README links now use ChordVox names and paths.
- The public repository no longer advertises a hosted ChordVox service that is not available.

### Security

- Build helpers no longer download Windows binaries from the retired upstream repository.
- Hosted IPC handlers fail closed before reading an endpoint or forwarding audio, text, cookies, or streaming-token requests.

## [1.5.43] - 2026-03-08

- Historical public community snapshot. Refer to the current source and README for supported behavior.

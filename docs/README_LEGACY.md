# ChordVox historical notes

> This file is retained because older README links point here. It is a short orientation page, not a current product guide. Use the repository README and the latest GitHub Release for current installation and feature information.

## Current processing model

ChordVox supports local speech recognition and optional third-party providers configured with your own API keys (BYOK). ChordVox does not operate a hosted transcription, reasoning, usage, or billing service. Any remote provider account, quota, and charge belong to the provider you selected.

- **Local processing:** audio stays on the device after the model has been downloaded.
- **BYOK providers:** configure the provider, endpoint, model, and key in Settings.
- **Support:** use [GitHub Issues](https://github.com/GravityPoet/ChordVox/issues) or the current README contact information.

## Source and attribution

This public repository contains the community source tree. Keep the repository license, `NOTICE`, and `resources/legal/OPEN_SOURCE_NOTICES.txt` with source and release artifacts. The exact upstream attribution is recorded in the legal files.

## Where to look now

- Installation and platform setup: [`README.md`](../README.md)
- Troubleshooting: [`TROUBLESHOOTING.md`](../TROUBLESHOOTING.md)
- Local speech models: [`LOCAL_WHISPER_SETUP.md`](../LOCAL_WHISPER_SETUP.md)
- Debug logging: [`DEBUG.md`](../DEBUG.md)
- Releases: <https://github.com/GravityPoet/ChordVox/releases/latest>

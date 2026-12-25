<h2 align="center">🌐 <a href="./README.zh.md">中文用户：点击查看中文版 README</a></h2>

<div align="center">

<img src="assets/logo.png" alt="ChordVox App Icon" width="88" />

<h1>ChordVox</h1>

<p><strong>"Your voice is the fastest keyboard."</strong><br/>Local-first AI voice input for macOS, Windows &amp; Linux — free forever offline speech-to-text, AI polish, and instant input in any app with zero window switching.</p>

<p>Stop paying $85–$144/yr for cloud dictation · Unlimited local transcription free forever · Audio stays on your device in local mode</p>

<p>
  <a href="https://github.com/GravityPoet/ChordVox/releases/latest"><img src="https://img.shields.io/github/v/release/GravityPoet/ChordVox?style=flat-square&label=Release&color=0071e3" alt="Latest Release" /></a>
  <a href="#quick-start"><img src="https://img.shields.io/badge/Platform-macOS%20%7C%20Windows%20%7C%20Linux-111827?style=flat-square" alt="Platform: macOS | Windows | Linux" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/github/license/GravityPoet/ChordVox?style=flat-square&label=Community%20Source&color=10b981" alt="Community Source License: AGPL-3.0" /></a>
</p>

<p>
  <a href="#quick-start"><img src="https://img.shields.io/badge/Download%20Free-macOS%20%C2%B7%20Win%20%C2%B7%20Linux-0071e3?style=for-the-badge&logo=github" alt="Download Free for macOS, Windows, and Linux" /></a>
  &nbsp;
  <a href="https://chordvox.com/tutorial?utm_source=github&utm_medium=readme&utm_campaign=hero_cta"><img src="https://img.shields.io/badge/Setup%20Guide-60s%20Quick%20Start-111827?style=for-the-badge" alt="60-Second Setup Guide" /></a>
</p>

<p>
  <a href="https://chordvox.com/?lang=en&utm_source=github&utm_medium=readme&utm_campaign=hero_nav">Website</a> ·
  <a href="#why-chordvox">Save vs. Cloud Apps</a> ·
  <a href="https://github.com/GravityPoet/ChordVox/discussions">Discussions</a> ·
  <a href="https://t.me/chordvox6">Telegram Community</a>
</p>

<a href="https://github.com/GravityPoet/ChordVox/raw/refs/heads/main/assets/chordvox-from-silence.mp4"><img src="assets/chordvox-from-silence.webp" alt="Download the ChordVox demo: Silk Wave for a team reply, Aurora Orb for an editing note, and Nebula for an email with AI polish" width="100%" /></a>

</div>

<p align="center"><a href="https://github.com/GravityPoet/ChordVox/raw/refs/heads/main/assets/chordvox-from-silence.mp4"><strong>Download the full demo with sound</strong></a> · 1 min 16 sec · 4K at 60 fps · MP4, 40.9 MiB<br/>
<sub>ChordVox transcribed three Qwen3-TTS voices locally. The input fields are illustrated. Qwen3.5 generated the email polish example outside the app.</sub></p>

---

## Why ChordVox

You think at **150+ WPM**, type at **40 WPM**, and lose momentum every time you stop to fix messy dictation.

Built-in OS dictation leaves filler words and broken punctuation behind. Popular cloud AI dictation subscriptions charge **$85–$144 every year**, cap free usage at 2,000–8,000 words per week, send your audio to remote servers, and skip Linux altogether.

**ChordVox lets you keep your money and your privacy:** local offline speech-to-text is **free forever with unlimited words and no account required** across macOS, Windows, and Linux—saving you **$85–$144/year** in cloud subscription fees.

| Dimension | **ChordVox** | OS / Basic Dictation | Cloud Subscriptions *(Wispr Flow / Typeless)* | Superwhisper |
| --- | --- | --- | --- | --- |
| **Desktop Platforms** | **macOS 14+ (Apple Silicon), Windows 10/11 x64, Linux x64** | OS-locked | macOS, Windows *(No Linux)* | macOS, Windows *(No Linux)* |
| **Offline & Audio Privacy** | **100% offline local mode** (audio stays on device) | Often cloud-assisted | Cloud-dependent core workflow | Local-first + optional cloud |
| **Free Usage** | **Unlimited offline STT forever** + instant input + dictionary + no signup | Raw text only | 2,000–8,000 words/week cap | Unlimited local Whisper (2 basic modes) |
| **AI Polish & Model Control** | **BYOK** (OpenAI, Claude, Gemini, Groq, Cerebras, OpenRouter) + **Local GGUF LLMs** | None | Vendor-locked cloud models | Built-in + BYOK |
| **Typical Subscription Saved** *(checked Dec 2026)* | **Free forever local core** *(saves $85–$144/yr vs. cloud apps)* | Free *(no AI polish)* | **$15–$30/mo ($144/yr)** | **$8.49/mo ($84.99/yr · $249.99 buyout)** |

Full side-by-side comparisons with verified official sources: [ChordVox vs. Wispr Flow](https://chordvox.com/vs-wispr-flow?utm_source=github&utm_medium=readme&utm_campaign=compare) · [ChordVox vs. Typeless](https://chordvox.com/vs-typeless?utm_source=github&utm_medium=readme&utm_campaign=compare) · [ChordVox vs. Superwhisper](https://chordvox.com/vs-superwhisper?utm_source=github&utm_medium=readme&utm_campaign=compare).

**When NOT to choose ChordVox:**
- **Need an iOS or Android mobile keyboard today?** Wispr Flow, Typeless, or Superwhisper cover mobile; ChordVox is desktop-only.
- **Need an Intel Mac or Mac App Store notarized build?** Official macOS releases target Apple Silicon (`macOS 14+`) and distribute directly outside the App Store using a stable self-signed certificate (requiring a one-time macOS Security confirmation on first launch).

---

## Core Capabilities

- **Speak once, type straight into any app (zero window switching).** Trigger your hotkey inside VS Code, Cursor, Slack, Notion, browsers, terminals, or chat apps—speak naturally, and your finished text appears right where you're typing with no copy-paste or window switching. Native OS hooks (Swift/AppleScript on macOS, low-level keyboard hooks on Windows, XTest/ydotool on Linux) keep failed deliveries in local history so you never lose a dictation.
- **Free forever offline speech engines — zero Python setup.** Built-in native engines—`whisper.cpp` (Large, Turbo, and Chinese-optimized BELLE Whisper), NVIDIA `Parakeet`, Alibaba `Paraformer`, IBM `Granite Speech`, and `Cohere Transcribe`—run directly on your CPU/GPU. Includes **58+ speech languages**, **10 UI languages**, a custom domain dictionary for code/medical/legal terms, and locally encrypted history.
- **AI polish, BYOK, local GGUF LLMs & Multi-Shortcut Workflows.** Strip filler words, fix self-corrections, translate on the fly, or invoke assistant mode (*"Hi ChordVox, draft a polite decline..."*). Connect your own OpenAI, Anthropic Claude, Google Gemini, Groq, Cerebras, or OpenRouter keys—or stay 100% offline with local `Qwen`, `Mistral`, or `Llama` GGUF models via bundled `llama.cpp`. Assign independent hotkeys per workflow and batch-transcribe local audio/video files.

> **Real example — Raw speech → AI-polished output:**
> *"Umm... let's have a meeting this afternoon, maybe at 3, invite Bob... oh wait, invite Alice. We need to discuss the UI redesign."*
> **`[Meeting Notice] Time: 3:00 PM today · Attendee: Alice · Topic: UI redesign discussion.`**

---

## Quick Start

**Prerequisites:** `macOS 14+ (Apple Silicon M1–M4)` · `Windows 10/11 (64-bit)` · `Linux x64 (Ubuntu 22.04+ compatible runtime)`. No Python, no credit card, and no account required.

### 1. Download Free

Each download button below goes through the stable `chordvox.com/download` resolver, which selects the matching asset from the latest published Release automatically. The links stay the same when a new version is published.

| Platform | Recommended Installer | Alternative Packages |
| --- | --- | --- |
| **macOS 14+ (Apple Silicon)** | [**Download DMG (`arm64`)**](https://chordvox.com/download?platform=mac-arm64&utm_source=github&utm_medium=readme&utm_campaign=quickstart) | Drag `ChordVox.app` into `Applications`, then launch from `Applications` |
| **Windows 10 / 11 (64-bit)** | [**Download Setup (`.exe`)**](https://chordvox.com/download?platform=win&utm_source=github&utm_medium=readme&utm_campaign=quickstart) | [Portable (`.exe`)](https://chordvox.com/download?platform=win-portable&utm_source=github&utm_medium=readme&utm_campaign=quickstart) |
| **Linux (64-bit)** | [**Download AppImage (`x86_64`)**](https://chordvox.com/download?platform=linux&utm_source=github&utm_medium=readme&utm_campaign=quickstart) | [`.deb`, `.rpm`, or `.tar.gz` on the latest Release](https://github.com/GravityPoet/ChordVox/releases/latest) |

Prefer automatic OS detection? Use [chordvox.com/download](https://chordvox.com/download?utm_source=github&utm_medium=readme&utm_campaign=quickstart) or browse [All GitHub Releases](https://github.com/GravityPoet/ChordVox/releases/latest).

### 2. Pick a Local Speech Model & Hotkey

Open ChordVox, grant microphone and input/accessibility permissions when prompted, download a free local engine (`Parakeet`, `Paraformer`, or `Whisper`) inside onboarding, and pick your trigger mode (**tap to start/stop** or **hold to talk**).

### 3. Speak & See It Land Instantly

Click into any text box (Notes, VS Code, Slack, or a browser), trigger your hotkey, speak one sentence, and release:

```text
[1] Press hotkey       -> Nebula overlay pulses "Listening..."
[2] Speak & release    -> Local engine transcribes on-device (0 audio uploaded)
[3] Instant input      -> Text appears right inside the app you are using
```

**macOS blocked on first launch?** Because ChordVox is distributed outside the App Store with a stable self-signed certificate, click **Done**, open **System Settings → Privacy & Security → Security**, and click **Open Anyway** (no terminal script needed; see full platform steps below).

---

## Who Uses ChordVox

- **Software Engineers & AI-Native Builders:** Dictate rich prompts into Cursor/Claude Code, PR descriptions, code reviews, and RFCs at speaking speed—while custom dictionary rules keep library and symbol names accurate.
- **Writers, Founders & Bilingual Teams:** Speak naturally in English or Chinese and get clean emails, meeting notes, Slack updates, and cross-language drafts without paying **$144/yr** for cloud dictation tools.
- **Privacy-Strict Professionals & Linux Desktop Users:** Keep legal, medical, financial, or proprietary notes 100% on-device with offline speech recognition and local GGUF models across macOS, Windows, and Linux.

---

## Deep Reference

<details>
<summary><strong>Architecture, Supported Engines &amp; Tech Stack</strong></summary>

```mermaid
flowchart LR
  A["Global Hotkey\n(Tap or Hold)"] --> B["Audio Capture\n(On-Device)"]
  B --> C["Local STT (Free Forever)\nwhisper.cpp · Parakeet\nParaformer · Granite · Cohere"]
  C --> D["AI Polish Pipeline\nBYOK Cloud / Local GGUF"]
  D --> E["Type Straight Into Any App\n(Zero Window Switching)"]
```

- **Local STT Engines (Free Forever):** `whisper.cpp` (`Large`, `Turbo`, Chinese-optimized `BELLE Whisper`), NVIDIA `Parakeet` (`parakeet-tdt-0.6b-v2/v3` via `sherpa-onnx`), Alibaba `Paraformer` (`paraformer-large-zh` + `ct-transformer` punctuation), IBM `Granite Speech`, `Cohere Transcribe`.
- **Cloud STT Providers (Opt-In):** OpenAI, OpenRouter, ElevenLabs, Groq, Azure Speech, Soniox, Deepgram, Google Cloud, Doubao.
- **AI Polish & Reasoning Engines:** BYOK cloud (`OpenAI`, `Anthropic Claude`, `Google Gemini`, `Groq`, `Cerebras`, `OpenRouter`, and custom OpenAI-compatible endpoints) or fully offline local GGUF (`Qwen`, `Mistral`, `Llama`, `OpenAI OSS`) via bundled `llama.cpp`.
- **Localization:** 58+ speech recognition languages; 10 UI locales (`en`, `zh-CN`, `zh-TW`, `ja`, `de`, `fr`, `es`, `pt`, `it`, `ru`).
- **Desktop Stack:** Electron · React 19 · TypeScript · Vite · Tailwind CSS v4 · shadcn/ui · SQLite (`better-sqlite3`, encrypted history at rest) · bundled FFmpeg.

</details>

<details>
<summary><strong>macOS First Launch &amp; Platform Setup Guides</strong></summary>

- **macOS 14+ (Apple Silicon):** Open the DMG, drag `ChordVox.app` into `Applications`, and launch it from `Applications`. Because ChordVox is distributed directly outside the App Store using a stable self-signed certificate (not Apple-notarized), macOS may block the first launch. Click **Done**, open **System Settings → Privacy & Security**, scroll to **Security**, click **Open** or **Open Anyway**, and confirm. If no button appears, try opening ChordVox from `Applications` once more and return to Security. The stable certificate preserves your app identity across updates.
- **Windows 10 / 11 (x64):** Run `ChordVox-Setup-*.exe` for standard installation with in-app updates, or launch the portable `.exe` directly. See [`WINDOWS_TROUBLESHOOTING.md`](./WINDOWS_TROUBLESHOOTING.md) if needed.
- **Linux (x64):** Run the `.AppImage` (Ubuntu 22.04+ compatible runtime, includes embedded AppImageUpdate metadata) or install the native `.deb` / `.rpm` package.
- **Full Guides:** [Interactive Setup Tutorial](https://chordvox.com/tutorial?utm_source=github&utm_medium=readme&utm_campaign=docs) · [`TROUBLESHOOTING.md`](./TROUBLESHOOTING.md) · [`LOCAL_WHISPER_SETUP.md`](./LOCAL_WHISPER_SETUP.md)

</details>

<details>
<summary><strong>Build Community Edition from Source (AGPL-3.0)</strong></summary>

Requires Node.js and npm. This public repository contains the AGPL-3.0 community source tree, while official prebuilt GitHub Releases ship ready-to-run desktop installers for macOS, Windows, and Linux.

```bash
git clone https://github.com/GravityPoet/ChordVox.git
cd ChordVox
npm install
npm run dev
```

For legacy technical notes and release history, see [`docs/README_LEGACY.md`](./docs/README_LEGACY.md) and [`CHANGELOG.md`](./CHANGELOG.md).

</details>

---

## Privacy and Licensing

- **Mode-Aware Privacy:** In local mode, speech-to-text runs entirely on your machine with zero audio uploads. Cloud transcription and cloud AI are strictly opt-in. Local transcription history is encrypted at rest (`0600` file permissions where supported), and diagnostics telemetry is opt-in and privacy-filtered. Read the full [Privacy Policy](https://chordvox.com/privacy?utm_source=github&utm_medium=readme&utm_campaign=footer) or [`docs/legal/PRIVACY.md`](./docs/legal/PRIVACY.md).
- **Editions & Open-Source Licensing:**
  - Local offline speech-to-text is free forever with no word limits and no account required; additional advanced workflow editions and terms are documented on [chordvox.com](https://chordvox.com/?lang=en&utm_source=github&utm_medium=readme&utm_campaign=footer).
  - The public `GravityPoet/ChordVox` community source code is open source under **[AGPL-3.0](./LICENSE)**. For closed-source integration without AGPL-3.0 copyleft obligations, contact Entropyhalo&#64;proton.me.
  - Third-party attributions: [`NOTICE`](./NOTICE) · [`OPEN_SOURCE_NOTICES.txt`](./resources/legal/OPEN_SOURCE_NOTICES.txt).

## Community and Support

- **GitHub Discussions:** [Ask questions, share workflows & vote on ideas](https://github.com/GravityPoet/ChordVox/discussions)
- **Telegram Channel:** [t.me/chordvox6](https://t.me/chordvox6) — release updates, tips, and feedback
- **Bug Reports & Feature Requests:** [GitHub Issues](https://github.com/GravityPoet/ChordVox/issues)
- **Contact:** Entropyhalo&#64;proton.me

<div align="center">

<br />

<a href="#quick-start"><img src="https://img.shields.io/badge/Download%20Free-macOS%20%C2%B7%20Win%20%C2%B7%20Linux-0071e3?style=for-the-badge&logo=github" alt="Download Free" /></a>
&nbsp;
<a href="https://chordvox.com/?lang=en&utm_source=github&utm_medium=readme&utm_campaign=footer_cta"><img src="https://img.shields.io/badge/Explore%20Website-chordvox.com-111827?style=for-the-badge" alt="Explore chordvox.com" /></a>

</div>

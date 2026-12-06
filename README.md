<h2 align="center">🌐 <a href="./README.zh.md">中文用户：点击查看中文版 README</a></h2>

<div align="center">

<img src="assets/logo.png" alt="ChordVox App Icon" width="88" />

<h1>ChordVox</h1>

<p><strong>"Your voice is the fastest keyboard."</strong><br/>Local-first AI voice input for macOS, Windows &amp; Linux — free offline speech-to-text, AI polish, and instant input in any app with zero window switching (no $144/yr cloud lock-in).</p>

<p>Free forever unlimited offline speech-to-text · Audio stays on your device in local mode · Pro AI polish, BYOK &amp; local LLMs</p>

<p>
  <a href="https://github.com/GravityPoet/ChordVox/releases/latest"><img src="https://img.shields.io/github/v/release/GravityPoet/ChordVox?style=flat-square&label=Release&color=0071e3" alt="Latest Release" /></a>
  <a href="#quick-start"><img src="https://img.shields.io/badge/Platform-macOS%20%7C%20Windows%20%7C%20Linux-111827?style=flat-square" alt="Platform: macOS | Windows | Linux" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/github/license/GravityPoet/ChordVox?style=flat-square&label=Community%20Source&color=10b981" alt="Community Source License: AGPL-3.0" /></a>
</p>

<p>
  <a href="#quick-start"><img src="https://img.shields.io/badge/Download%20Free-macOS%20%C2%B7%20Win%20%C2%B7%20Linux-0071e3?style=for-the-badge&logo=github" alt="Download Free for macOS, Windows, and Linux" /></a>
  &nbsp;
  <a href="#free-vs-pro-pricing"><img src="https://img.shields.io/badge/Upgrade%20to%20Pro-From%20%242.99%2Fmo-6366f1?style=for-the-badge" alt="Upgrade to Pro from $2.99/mo" /></a>
</p>

<p>
  <a href="https://chordvox.com/?lang=en&utm_source=github&utm_medium=readme&utm_campaign=hero_nav">Website</a> ·
  <a href="https://chordvox.com/tutorial?utm_source=github&utm_medium=readme&utm_campaign=hero_nav">Setup Guide</a> ·
  <a href="#why-chordvox">Compare Alternatives</a> ·
  <a href="https://t.me/chordvox6">Telegram Community</a>
</p>

<img src="assets/chordvox-demo-en-v35.webp" alt="ChordVox side-by-side demo comparing manual keyboard typing against instant AI voice input in any app" width="100%" />

</div>

---

## Why ChordVox

You think at **150+ WPM**, type at **40 WPM**, and lose momentum every time you stop to clean up messy voice transcripts.

Built-in OS dictation leaves filler words and broken punctuation behind. Cloud AI dictation tools lock you into **$85–$144/year** subscriptions, cap free usage at 2,000–8,000 words per week, depend on cloud servers for core dictation, and skip Linux altogether.

**ChordVox removes the trade-off:** unlimited local offline speech-to-text stays **free forever** across macOS, Windows, and Linux—and when you want AI rewriting, BYOK/local LLMs, and multi-workflow hotkeys, Pro costs **$27.99/year** (or **$37.99** one-time for the v1.x line).

| Dimension | **ChordVox** | OS / Basic Dictation | Cloud Subscriptions *(Wispr Flow / Typeless)* | Superwhisper |
| --- | --- | --- | --- | --- |
| **Desktop Platforms** | **macOS 14+ (Apple Silicon), Windows 10/11 x64, Linux x64** | OS-locked | macOS, Windows *(No Linux)* | macOS, Windows *(No Linux)* |
| **Offline & Audio Privacy** | **100% offline local mode** (audio stays on device) | Often cloud-assisted | Cloud-dependent core workflow | Local-first + optional cloud |
| **Free Tier** | **Unlimited local STT forever** + instant input in any app + dictionary | Raw text only | 2,000–8,000 words/week cap | Unlimited local Whisper (2 basic modes) |
| **AI Polish & Model Control** | **BYOK** (OpenAI, Claude, Gemini, Groq, Cerebras, OpenRouter) + **Local GGUF LLMs** | None | Vendor-locked cloud models | Built-in + BYOK |
| **Pro Pricing** *(checked Dec 2026)* | **$2.99/mo · $27.99/yr · $37.99 v1.x lifetime** | Free *(no AI polish)* | **$15–$30/mo ($144/yr)** | **$8.49/mo ($84.99/yr · $249.99 lifetime)** |

Full side-by-side breakdowns (with official pricing sources): [ChordVox vs. Wispr Flow](https://chordvox.com/vs-wispr-flow?utm_source=github&utm_medium=readme&utm_campaign=compare) · [ChordVox vs. Typeless](https://chordvox.com/vs-typeless?utm_source=github&utm_medium=readme&utm_campaign=compare) · [ChordVox vs. Superwhisper](https://chordvox.com/vs-superwhisper?utm_source=github&utm_medium=readme&utm_campaign=compare).

**When NOT to choose ChordVox:**
- **Need an iOS or Android mobile keyboard today?** Wispr Flow, Typeless, or Superwhisper cover mobile; ChordVox is desktop-only.
- **Need an Intel Mac or Mac App Store notarized build?** Official macOS releases target Apple Silicon (`macOS 14+`) and distribute directly outside the App Store using a stable self-signed certificate (requiring a one-time macOS Security confirmation on first launch).

---

## Core Capabilities

- **Speak once, type straight into any app (zero window switching).** Trigger your hotkey inside VS Code, Cursor, Slack, Notion, browsers, terminals, or chat apps—speak naturally, and your finished text appears right where you're typing with no copy-paste or window switching. Native OS hooks (Swift/AppleScript on macOS, low-level keyboard hooks on Windows, XTest/ydotool on Linux) preserve failed deliveries in local history so you never lose a dictation.
- **Unlimited offline transcription with zero Python setup.** Built-in native engines—`whisper.cpp` (Large, Turbo, and Chinese-optimized BELLE Whisper), NVIDIA `Parakeet`, Alibaba `Paraformer`, IBM `Granite Speech`, and `Cohere Transcribe`—run directly on your CPU/GPU. Supports **58+ speech languages**, **10 UI languages**, a custom domain dictionary for code/medical/legal terms, and locally encrypted history.
- **Turn rough speech into send-ready prose with BYOK or local LLMs (Pro).** Strip filler words, fix self-corrections, translate on the fly, or switch into assistant mode (*"Hi ChordVox, draft a polite decline..."*). Connect your own OpenAI, Anthropic Claude, Google Gemini, Groq, Cerebras, or OpenRouter keys—or stay 100% offline with local `Qwen`, `Mistral`, or `Llama` GGUF models via bundled `llama.cpp`. Assign separate hotkeys per workflow and batch-transcribe local audio/video files.

> **Real example — Raw speech → AI-polished output:**
> *"Umm... let's have a meeting this afternoon, maybe at 3, invite Bob... oh wait, invite Alice. We need to discuss the UI redesign."*
> **`[Meeting Notice] Time: 3:00 PM today · Attendee: Alice · Topic: UI redesign discussion.`**

---

## Quick Start

**Prerequisites:** `macOS 14+ (Apple Silicon M1–M4)` · `Windows 10/11 (64-bit)` · `Linux x64 (Ubuntu 22.04+ compatible runtime)`. No Python and no account required for free local dictation.

### 1. Download the Installer (`v1.5.146`)

| Platform | Recommended Installer | Alternative Packages |
| --- | --- | --- |
| **macOS 14+ (Apple Silicon)** | [**Download DMG (`arm64`)**](https://github.com/GravityPoet/ChordVox/releases/download/v1.5.146/ChordVox-1.5.146-arm64.dmg) | Drag `ChordVox.app` into `Applications`, then launch from `Applications` |
| **Windows 10 / 11 (64-bit)** | [**Download Setup (`.exe`)**](https://github.com/GravityPoet/ChordVox/releases/download/v1.5.146/ChordVox-Setup-1.5.146.exe) | [Portable (`.exe`)](https://github.com/GravityPoet/ChordVox/releases/download/v1.5.146/ChordVox-1.5.146.exe) |
| **Linux (64-bit)** | [**Download AppImage (`x86_64`)**](https://github.com/GravityPoet/ChordVox/releases/download/v1.5.146/ChordVox-1.5.146-x86_64.AppImage) | [`.deb`](https://github.com/GravityPoet/ChordVox/releases/download/v1.5.146/ChordVox-1.5.146-linux-amd64.deb) · [`.rpm`](https://github.com/GravityPoet/ChordVox/releases/download/v1.5.146/ChordVox-1.5.146-linux-x86_64.rpm) · [`.tar.gz`](https://github.com/GravityPoet/ChordVox/releases/download/v1.5.146/ChordVox-1.5.146-linux-x64.tar.gz) |

Prefer automatic OS detection? Use [chordvox.com/download](https://chordvox.com/download?utm_source=github&utm_medium=readme&utm_campaign=quickstart) or browse [All GitHub Releases](https://github.com/GravityPoet/ChordVox/releases/latest).

### 2. Download a Local Model & Pick Your Hotkey

Open ChordVox, grant microphone and input/accessibility permission when prompted, choose a local engine (`Parakeet`, `Paraformer`, or `Whisper`) inside onboarding, and set your trigger mode (**tap to start/stop** or **hold to talk**).

### 3. Speak & See It Land Instantly

Click into any text box (Notes, VS Code, Slack, or a browser), trigger your hotkey, speak one sentence, and release:

```text
[1] Press hotkey       -> Nebula overlay pulses "Listening..."
[2] Speak & release    -> Local engine transcribes on-device (0 audio uploaded)
[3] Instant input      -> Text appears right inside the app you are using
```

**macOS blocked on first launch?** Because ChordVox is distributed outside the App Store with a stable self-signed certificate, click **Done**, open **System Settings → Privacy & Security → Security**, and click **Open Anyway** (no terminal script needed; see full platform steps below).

---

## Free vs Pro Pricing

Start with unlimited offline dictation at **$0 forever**—no credit card, no word caps, no signup wall. Upgrade to **Pro** only when you want AI to replace daily editing, transcribe long recordings, or power custom workflows with your own API keys or local LLMs.

| Capability | **Free Edition (`$0` Forever)** | **Pro Edition** |
| --- | --- | --- |
| Local offline speech-to-text (`whisper.cpp`, `Parakeet`, `Paraformer`, `Granite`, `Cohere`) | ✅ Unlimited, free forever | ✅ Included |
| Direct input in any app (zero window switching), custom dictionary & local history | ✅ Included *(no signup)* | ✅ Included |
| AI text polishing, punctuation, restructuring & rewriting | — *(Raw transcript only)* | ✅ Included |
| BYOK (OpenAI, Claude, Gemini, Groq, Cerebras, OpenRouter) & Local GGUF LLMs | — *(Built-in STT only)* | ✅ Included |
| Batch audio / video file transcription | — *(Real-time only)* | ✅ Included |
| Prompt Studio & Multi-Shortcut Workflows | — | ✅ Included |
| Priority email support | Community / Issues | ✅ Yearly & Lifetime |

### Transparent Plans

| Plan | Price | Best For | Get Started |
| --- | --- | --- | --- |
| **Free** | **$0** forever | Unlimited private offline dictation | [Download Free](#quick-start) |
| **Pro Monthly** | **$2.99 / mo** | Low-commitment trial of AI polish & workflows | [Get Pro Monthly →](https://www.creem.io/payment/prod_2o9hw2YjdVh3Kf4cLcj4BK) |
| **Pro Yearly** *(Most Popular)* | **$27.99 / yr** *(vs. $35.88 monthly)* | Daily writers, devs & founders (+ priority support) | [**Get Pro Yearly →**](https://www.creem.io/payment/prod_6oEF4pZffV2mckuvXN9ozz) |
| **Pro Lifetime** *(Limited 999 slots)* | **$37.99** one-time *(regular $69.99)* | One-time buyout for the entire v1.x major line | [**Get Pro Lifetime →**](https://www.creem.io/payment/prod_1u8EZofkxqpCa7mBBXgIi0) |

> **Want to test Pro before buying?** Sign in inside ChordVox to join the active account Pro campaign, or invite a friend via [chordvox.com/invite](https://chordvox.com/invite?utm_source=github&utm_medium=readme&utm_campaign=pricing_referral)—once qualified, **both of you receive 30 days of incremental Pro access**.

*Payments are processed by **Creem** (merchant of record); checkout calculates applicable tax. Your desktop license key (`1 key = 1 device`) is delivered immediately on-screen and by email—activate inside **Settings → Account → Desktop License**. Subscriptions cancel anytime. View full [Pricing](https://chordvox.com/?lang=en&utm_source=github&utm_medium=readme&utm_campaign=pricing_footer#pricing), [Terms](https://chordvox.com/terms?utm_source=github&utm_medium=readme&utm_campaign=pricing_footer), and [Refund Policy](https://chordvox.com/refund?utm_source=github&utm_medium=readme&utm_campaign=pricing_footer).*

---

## Who Uses ChordVox

- **Software Engineers & AI-Native Builders:** Dictate rich prompts into Cursor/Claude Code, PR descriptions, code reviews, and RFCs at speaking speed—while custom dictionary rules keep library and symbol names accurate.
- **Founders, PMs & Bilingual Teams:** Speak naturally in English or Chinese and output ready-to-send emails, meeting notices, Slack updates, or cross-language client replies without paying `$144/yr` per seat.
- **Privacy-Strict Professionals & Linux Desktop Users:** Keep legal, medical, financial, or proprietary notes 100% on-device with offline STT and local GGUF reasoning across macOS, Windows, and Linux.

---

## Deep Reference

<details>
<summary><strong>Architecture, Supported Engines &amp; Tech Stack</strong></summary>

```mermaid
flowchart LR
  A["Global Hotkey\n(Tap or Hold)"] --> B["Audio Capture\n(On-Device)"]
  B --> C["Local STT (Free)\nwhisper.cpp · Parakeet\nParaformer · Granite · Cohere"]
  C --> D["AI Polish (Pro)\nBYOK Cloud / Local GGUF"]
  D --> E["Type Straight Into Any App\n(Zero Window Switching)"]
```

- **Local STT Engines (Free Forever):** `whisper.cpp` (`Large`, `Turbo`, Chinese-optimized `BELLE Whisper`), NVIDIA `Parakeet` (`parakeet-tdt-0.6b-v2/v3` via `sherpa-onnx`), Alibaba `Paraformer` (`paraformer-large-zh` + `ct-transformer` punctuation), IBM `Granite Speech`, `Cohere Transcribe`.
- **Optional Cloud STT (Opt-In):** OpenAI, OpenRouter, ElevenLabs, Groq, Azure Speech, Soniox, Deepgram, Google Cloud, Doubao.
- **AI Polish / Reasoning (Pro):** BYOK cloud (`OpenAI`, `Anthropic Claude`, `Google Gemini`, `Groq`, `Cerebras`, `OpenRouter`, and custom OpenAI-compatible endpoints) or fully offline local GGUF (`Qwen`, `Mistral`, `Llama`, `OpenAI OSS`) via bundled `llama.cpp`.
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

Requires Node.js and npm. Note that this public repository contains the AGPL-3.0 community source tree, while official prebuilt GitHub Releases ship the full desktop installer builds (free local tier + optional Pro features).

```bash
git clone https://github.com/GravityPoet/ChordVox.git
cd ChordVox
npm install
npm run dev
```

To inspect legacy technical notes, see [`docs/README_LEGACY.md`](./docs/README_LEGACY.md) and [`CHANGELOG.md`](./CHANGELOG.md).

</details>

---

## Privacy and Licensing

- **Mode-Aware Privacy:** In local mode, speech-to-text runs entirely on your machine with zero audio uploads. Cloud transcription and cloud AI are strictly opt-in. Local transcription history is encrypted at rest (`0600` file permissions where supported), and diagnostics telemetry is opt-in and privacy-filtered. Read the full [Privacy Policy](https://chordvox.com/privacy?utm_source=github&utm_medium=readme&utm_campaign=footer) or [`docs/legal/PRIVACY.md`](./docs/legal/PRIVACY.md).
- **Open-Source & Commercial Licensing:**
  - The public `GravityPoet/ChordVox` community source code is licensed under **[AGPL-3.0](./LICENSE)**.
  - Official prebuilt customer releases include the free forever local tier and optional commercial Pro features governed by the [ChordVox Terms of Service](https://chordvox.com/terms?utm_source=github&utm_medium=readme&utm_campaign=footer).
  - Need **commercial dual-licensing** (closed-source integration without AGPL-3.0 copyleft obligations) or **multi-seat team licensing**? Email gravitypoet&#64;icloud.com.
  - Third-party open-source attributions: [`NOTICE`](./NOTICE) · [`OPEN_SOURCE_NOTICES.txt`](./resources/legal/OPEN_SOURCE_NOTICES.txt).

## Community and Support

- **Telegram Channel:** [t.me/chordvox6](https://t.me/chordvox6) — release updates, tips, and feedback
- **Bug Reports & Feature Requests:** [GitHub Issues](https://github.com/GravityPoet/ChordVox/issues)
- **Sales, Commercial Licensing & Billing Support:** gravitypoet&#64;icloud.com

<div align="center">

<br />

<a href="#quick-start"><img src="https://img.shields.io/badge/Download%20Free-macOS%20%C2%B7%20Win%20%C2%B7%20Linux-0071e3?style=for-the-badge&logo=github" alt="Download Free" /></a>
&nbsp;
<a href="https://chordvox.com/?lang=en&utm_source=github&utm_medium=readme&utm_campaign=footer_cta#pricing"><img src="https://img.shields.io/badge/Upgrade%20to%20Pro-From%20%242.99%2Fmo-6366f1?style=for-the-badge" alt="Upgrade to Pro" /></a>

</div>

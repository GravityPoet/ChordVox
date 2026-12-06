<h2 align="center">🌐 <a href="./README.md">English Version — Read in English</a></h2>

<div align="center">

<img src="assets/logo.png" alt="ChordVox 应用图标" width="88" />

<h1>ChordVox AI 语音输入法</h1>

<p><strong>“你的嘴，就是最快的键盘。”</strong><br/>面向 macOS、Windows 与 Linux 的本地优先 AI 语音输入法 —— 永久免费本地离线转写、AI 智能润色，说完直接上屏，全程免切窗，告别高价云端订阅与隐私裸奔。</p>

<p>本地离线语音转文字永久免费不限字数 · 本地模式音频不出本机 · Pro 解锁 AI 润色、自备模型（BYOK）与本地大模型</p>

<p>
  <a href="https://github.com/GravityPoet/ChordVox/releases/latest"><img src="https://img.shields.io/github/v/release/GravityPoet/ChordVox?style=flat-square&label=%E6%9C%80%E6%96%B0%E7%89%88%E6%9C%AC&color=0071e3" alt="最新版本" /></a>
  <a href="#60-秒快速上手"><img src="https://img.shields.io/badge/%E6%94%AF%E6%8C%81%E5%B9%B3%E5%8F%B0-macOS%20%7C%20Windows%20%7C%20Linux-111827?style=flat-square" alt="支持平台：macOS | Windows | Linux" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/github/license/GravityPoet/ChordVox?style=flat-square&label=%E7%A4%BE%E5%8C%BA%E6%BA%90%E7%A0%81&color=10b981" alt="社区源码协议：AGPL-3.0" /></a>
</p>

<p>
  <a href="#60-秒快速上手"><img src="https://img.shields.io/badge/%E5%85%8D%E8%B4%B9%E4%B8%8B%E8%BD%BD-macOS%20%C2%B7%20Win%20%C2%B7%20Linux-0071e3?style=for-the-badge&logo=github" alt="免费下载全平台安装包" /></a>
  &nbsp;
  <a href="#免费版与-pro-方案"><img src="https://img.shields.io/badge/%E8%A7%A3%E9%94%81%20Pro-%C2%A521%2F%E6%9C%88%E8%B5%B7-6366f1?style=for-the-badge" alt="解锁 Pro，¥21/月起" /></a>
</p>

<p>
  <a href="https://chordvox.com/?lang=zh&utm_source=github&utm_medium=readme_zh&utm_campaign=hero_nav">官方网站</a> ·
  <a href="https://chordvox.com/tutorial?utm_source=github&utm_medium=readme_zh&utm_campaign=hero_nav">配置教程</a> ·
  <a href="#为什么选择-chordvox">竞品对比</a> ·
  <a href="#社群与支持">QQ 交流群 / Telegram</a>
</p>

<img src="assets/chordvox-demo-zh-v35.webp" alt="ChordVox 中文动态演示：键盘打字对比 AI 语音说完直接上屏" width="100%" />

</div>

---

## 为什么选择 ChordVox

大脑每分钟涌出 **150+ 字**，手指敲键盘却只有 **40 字左右**；而用传统语音听写，删口水话、补标点、来回切窗复制粘贴，反而更打断思路。

与此同时，主流云端 AI 语音工具动辄每年收取 **\$85–\$144/年**，免费版限每周 2,000–8,000 字，核心转写依赖云端上传，还普遍不支持 Linux。

**ChordVox 直接打破这道取舍：** 本地离线语音转文字在 macOS、Windows 与 Linux 上**永久免费、不限字数**；当你需要 AI 自动去口水话、分段润色、自备模型（BYOK）和批量音视频转写时，Pro 年付仅 **¥188/年（\$27.99）**，限量 v1.x 终身买断仅 **¥258（\$37.99）**。

| 对比维度 | **ChordVox** | 系统自带 / 普通听写 | 云端订阅产品*（Wispr Flow / Typeless）* | Superwhisper |
| --- | --- | --- | --- | --- |
| **桌面平台覆盖** | **macOS 14+（Apple 芯片）、Windows 10/11 x64、Linux x64** | 绑定单一系统 | macOS、Windows*（无 Linux）* | macOS、Windows*（无 Linux）* |
| **离线与音频隐私** | **100% 本地离线模式**（音频不出本机） | 往往依赖云端 | 核心流程依赖云端处理 | 本地优先 + 云端可选 |
| **免费版额度** | **本地转写永久免费不限字数** + 说完直接上屏 + 词典 | 仅输出粗糙原文 | 每周限 2,000–8,000 字 | 本地 Whisper（2 个基础模式） |
| **AI 润色与模型自由度** | **BYOK**（OpenAI / Claude / Gemini / Groq / Cerebras / OpenRouter）+ **本地 GGUF 模型** | 无 | 绑定厂商内置云模型 | 内置 + BYOK |
| **Pro 价格** *（核验于 2026 年 12 月）* | **¥21/月 · ¥188/年 · ¥258 终身** *（\$2.99 / \$27.99 / \$37.99）* | 免费*（无 AI 润色）* | **\$15–\$30/月（\$144/年）** | **\$8.49/月（\$84.99/年 · \$249.99 终身）** |

查看带官网来源的逐项深度对比：[ChordVox vs Wispr Flow](https://chordvox.com/vs-wispr-flow?utm_source=github&utm_medium=readme_zh&utm_campaign=compare) · [ChordVox vs Typeless](https://chordvox.com/vs-typeless?utm_source=github&utm_medium=readme_zh&utm_campaign=compare) · [ChordVox vs Superwhisper](https://chordvox.com/vs-superwhisper?utm_source=github&utm_medium=readme_zh&utm_campaign=compare)。

**什么时候不适合选 ChordVox？**
- **你现在刚需 iOS / Android 手机语音键盘？** Wispr Flow、Typeless 或 Superwhisper 覆盖移动端，ChordVox 目前专注桌面端。
- **你使用 Intel 芯片 Mac，或要求从 Mac App Store 免确认安装？** 官方 macOS 包面向 Apple 芯片（macOS 14+），通过官网与 GitHub 直接分发并采用固定自签名证书，首次启动需在“系统设置 → 安全性”手动放行一次。

---

## 三大核心优势

- **按一下快捷键，说完直接上屏，全程免切窗。** 无论在 VS Code、Cursor、微信、Slack、Notion、浏览器还是终端里，按住或点按快捷键自然说话，文字自动落入当前正在使用的输入框，无需复制粘贴、无需切换窗口。底层采用各系统原生输入与键盘监听能力（macOS Swift/AppleScript、Windows 底层钩子、Linux XTest/ydotool）；即使目标软件拒绝输入，转写结果也会保留在历史记录中，绝不丢稿。
- **内置多套高性能本地引擎，断网也能免费畅写。** 原生打包 `whisper.cpp`（含中文深度优化的 BELLE Whisper）、NVIDIA `Parakeet`、阿里 `Paraformer`、IBM `Granite Speech` 与 `Cohere Transcribe`，**无需折腾 Python 环境**。支持 **58+ 种语音语言**、**10 种界面语言**、自定义专业词典（代码/医学/法律术语）以及本地静态加密历史记录。
- **Pro AI 润色与专属工作流：口语秒变可直接发送的成稿。** 自动剔除“嗯、那个”和改口重复，整理标点分段，或直接对它下指令（*“Hi ChordVox，帮我用英文回复客户……”*）。自由接入你自己的 OpenAI、Claude、Gemini、Groq、Cerebras、OpenRouter Key，或在内置 `llama.cpp` 上纯离线运行 `Qwen` / `Mistral` / `Llama` 本地 GGUF 模型；支持多套快捷键分流工作流，以及本地音视频长文件批量转录。

> **真实效果对照 —— 语音原文 → AI 精修成稿：**
> *“嗯今天下午我们搞个会吧，大概三点，叫上老王，哦不对叫上小李，讨论下那个界面改版。”*
> **`【会议通知】时间：今日下午 3:00 · 参与人：小李 · 主题：界面改版讨论说明。`**

---

## 60 秒快速上手

**系统要求：** `macOS 14+（Apple 芯片 M1–M4）` · `Windows 10/11（64 位）` · `Linux x64（Ubuntu 22.04 或兼容运行库）`。免费本地转写无需 Python，无需注册账号。

### 1. 下载官方安装包（`v1.5.146`）

| 操作系统 | 推荐安装包 | 其他格式 / 说明 |
| --- | --- | --- |
| **macOS 14+（Apple 芯片）** | [**下载推荐 DMG（`arm64`）**](https://github.com/GravityPoet/ChordVox/releases/download/v1.5.146/ChordVox-1.5.146-arm64.dmg) | 把 `ChordVox.app` 拖入 `Applications`，再从 `Applications` 启动 |
| **Windows 10 / 11（64 位）** | [**下载推荐安装版（`.exe`）**](https://github.com/GravityPoet/ChordVox/releases/download/v1.5.146/ChordVox-Setup-1.5.146.exe) | [便携免安装版（`.exe`）](https://github.com/GravityPoet/ChordVox/releases/download/v1.5.146/ChordVox-1.5.146.exe) |
| **Linux（64 位）** | [**下载通用 AppImage（`x86_64`）**](https://github.com/GravityPoet/ChordVox/releases/download/v1.5.146/ChordVox-1.5.146-x86_64.AppImage) | [`.deb`](https://github.com/GravityPoet/ChordVox/releases/download/v1.5.146/ChordVox-1.5.146-linux-amd64.deb) · [`.rpm`](https://github.com/GravityPoet/ChordVox/releases/download/v1.5.146/ChordVox-1.5.146-linux-x86_64.rpm) · [`.tar.gz`](https://github.com/GravityPoet/ChordVox/releases/download/v1.5.146/ChordVox-1.5.146-linux-x64.tar.gz) |

想自动识别系统匹配下载？可访问 [chordvox.com/download](https://chordvox.com/download?utm_source=github&utm_medium=readme_zh&utm_campaign=quickstart) 或查看 [GitHub 全部版本](https://github.com/GravityPoet/ChordVox/releases/latest)。

### 2. 选择本地语音模型与激活快捷键

打开 ChordVox，按引导授予麦克风与输入/辅助功能权限，在应用内一键下载所需本地模型（如 `Paraformer`、`Parakeet` 或 `BELLE Whisper`），并选择你的习惯模式（**点按开始/停止**或**按住说话、松开结束**）。

### 3. 开口说一句，体验直接上屏

点进任意输入框（备忘录、VS Code、微信或浏览器），触发快捷键说一句话后松开：

```text
[1] 触发快捷键       -> Nebula 悬浮层亮起「语音聆听中」
[2] 说完松开         -> 本地语音引擎在设备端完成转写（本地模式 0 上传）
[3] 说完直接上屏     -> 文字自动落入当前输入框，全程免切窗
```

**macOS 首次启动被系统拦截？** 因应用未上架 App Store 且采用固定自签名证书，先点**“完成”**，打开**“系统设置 → 隐私与安全 → 安全性”**，点击**“打开”或“仍要打开”**并按提示确认即可（无需运行终端脚本，详见下方平台指南）。

---

## 免费版与 Pro 方案

先以 **¥0 永久免费**跑通离线本地转写——免注册、不限字数、不绑卡。只有当你每天都要写邮件、会议纪要、客户回复、批量整理音视频或用自备大模型加速交付时，再按需升级 **Pro**。

| 功能特性 | **永久免费版（¥0）** | **Pro 专业版** |
| --- | --- | --- |
| 本地离线语音转写（`whisper.cpp` / `Parakeet` / `Paraformer` / `Granite` / `Cohere`） | ✅ 永久免费，不限字数 | ✅ 包含 |
| 说完直接上屏（全程免切窗）、基础自定义词典与本地历史记录 | ✅ 包含*（免注册）* | ✅ 包含 |
| AI 智能润色、标点分段、纠错与重写 | — *（仅输出转写原文）* | ✅ 包含 |
| BYOK 自备第三方 API Key 与本地离线 GGUF 大模型（`llama.cpp`） | — *（仅限内置语音引擎）* | ✅ 包含 |
| 本地音视频长文件批量转录 | — *（仅实时听写）* | ✅ 包含 |
| Prompt Studio 提示词工作室与多套快捷键工作流 | — | ✅ 包含 |
| 优先专属邮件技术支持 | 社群 / GitHub Issues | ✅ 年付 / 终身包含 |

### 透明定价与直达购买

| 方案 | 价格 | 适用场景 | 立即获取 |
| --- | --- | --- | --- |
| **永久免费版** | **¥0 永久** | 零成本高频本地语音转文字 | [免费下载](#60-秒快速上手) |
| **Pro 月付** | **¥21 / 月** *（\$2.99）* | 低门槛试用 AI 润色与高级工作流，随时可取消 | [获取 Pro 月付 →](https://www.creem.io/payment/prod_2o9hw2YjdVh3Kf4cLcj4BK) |
| **Pro 年付** *（最受欢迎 · 省 25%）* | **¥188 / 年** *（按月计 ¥252 · \$27.99）* | 日常主力写作与开发输出（含优先邮件支持） | [**获取 Pro 年付 →**](https://www.creem.io/payment/prod_6oEF4pZffV2mckuvXN9ozz) |
| **Pro 终身** *（限量 999 份）* | **¥258 买断** *（原价 ¥498 · \$37.99）* | 一次买断当前 v1.x 大版本线更新与优先支持 | [**获取 Pro 终身 →**](https://www.creem.io/payment/prod_1u8EZofkxqpCa7mBBXgIi0) |

> **想先免费体验 Pro？** 在 ChordVox 应用内登录账号即可参与当前 Pro 权益活动；或通过 [chordvox.com/invite](https://chordvox.com/invite?utm_source=github&utm_medium=readme_zh&utm_campaign=pricing_referral) 邀请好友，达标后**双方各得 30 天增量 Pro 权益**。

*付款由 **Creem** 作为商户处理，价格不含税（以结账页显示为准）。付款成功后页面与邮件自动发放授权码（`1 码 1 设备`），在**「设置 → 账户 → 桌面授权」**粘贴即刻生效；订阅可随时在客户门户取消续费。详见官网 [定价页](https://chordvox.com/?lang=zh&utm_source=github&utm_medium=readme_zh&utm_campaign=pricing_footer#pricing)、[服务条款](https://chordvox.com/terms?utm_source=github&utm_medium=readme_zh&utm_campaign=pricing_footer) 与 [退款政策](https://chordvox.com/refund?utm_source=github&utm_medium=readme_zh&utm_campaign=pricing_footer)。*

---

## 适用人群与场景

- **软件工程师与 AI 编程重度用户：** 在 Cursor、VS Code、终端里直接口述长 Prompt、PR 说明、代码审查意见与技术方案，配合专业自定义词典稳住代码与架构名词准确率。
- **管理者、产品经理与跨境沟通者：** 中文随口说出想法，AI 直接输出结构化会议通知、周报或地道英文客户回复，省去每天反复改稿时间，成本仅为海外云端订阅产品的零头。
- **隐私敏感行业与 Linux 桌面用户：** 法律、医疗、金融从业者及 Linux 开发者可在本地完成全部语音识别与可选本地 GGUF 润色，敏感对话全程留在自己的设备上。

---

## 深度技术参考

<details>
<summary><strong>技术架构、支持的语音与大模型清单</strong></summary>

```mermaid
flowchart LR
  A["全局快捷键\n（点按 / 按住）"] --> B["本地音频采集\n（设备端）"]
  B --> C["本地语音引擎（免费）\nwhisper.cpp · Parakeet\nParaformer · Granite · Cohere"]
  C --> D["AI 智能润色（Pro）\nBYOK 云模型 / 本地 GGUF"]
  D --> E["说完直接上屏\n（全程免切窗 · 失败保留历史）"]
```

- **本地语音转文字引擎（永久免费）：** `whisper.cpp`（`Large`、`Turbo` 及中文优化 `BELLE Whisper`）、NVIDIA `Parakeet`（`parakeet-tdt-0.6b-v2/v3`，基于 `sherpa-onnx`）、阿里 `Paraformer`（`paraformer-large-zh` + `ct-transformer` 标点模型）、IBM `Granite Speech`、`Cohere Transcribe`。
- **可选云端语音识别（按需启用）：** OpenAI、OpenRouter、ElevenLabs、Groq、Azure Speech、Soniox、Deepgram、Google Cloud、豆包语音。
- **AI 润色与推理（Pro）：** 自备云端 API（`OpenAI`、`Anthropic Claude`、`Google Gemini`、`Groq`、`Cerebras`、`OpenRouter` 及自定义 OpenAI 兼容端点）或通过内置 `llama.cpp` 纯离线运行本地 GGUF 模型（`Qwen`、`Mistral`、`Llama`、`OpenAI OSS`）。
- **多语言覆盖：** 支持 58+ 种语音语言；完整提供 10 种界面语言（简中、繁中、英、日、德、法、西、葡、意、俄）。
- **桌面端技术栈：** Electron · React 19 · TypeScript · Vite · Tailwind CSS v4 · shadcn/ui · SQLite（`better-sqlite3`，本地历史静态加密）· 内置 FFmpeg。

</details>

<details>
<summary><strong>macOS 首次启动与三端平台安装排障</strong></summary>

- **macOS 14+（Apple 芯片）：** 打开 DMG，把 `ChordVox.app` 拖到 `Applications`，再从 `Applications` 打开。因软件通过官网/GitHub 直接分发且使用固定自签名证书（未经 Apple 公证），首次打开可能被 macOS 拦截。先点**“完成”**，打开**“系统设置 → 隐私与安全”**（部分版本称“隐私与安全性”），向下滚动到**“安全性”**，点**“打开”或“仍要打开”**并按提示确认。若未出现放行按钮，请先从 `Applications` 再次尝试打开后再返回“安全性”。固定证书会在后续版本更新中保持一致的应用身份。
- **Windows 10 / 11（64 位）：** 优先使用 `ChordVox-Setup-*.exe` 安装版以获得应用内更新体验，或直接运行便携版 `.exe`。遇到问题可查阅 [`WINDOWS_TROUBLESHOOTING.md`](./WINDOWS_TROUBLESHOOTING.md)。
- **Linux（64 位）：** 直接运行 `.AppImage`（需兼容 Ubuntu 22.04 运行库，内置 AppImageUpdate 增量更新元数据），或安装原生 `.deb` / `.rpm` 包。
- **更多教程：** [官网交互式配置教程](https://chordvox.com/tutorial?utm_source=github&utm_medium=readme_zh&utm_campaign=docs) · [`TROUBLESHOOTING.md`](./TROUBLESHOOTING.md) · [`LOCAL_WHISPER_SETUP.md`](./LOCAL_WHISPER_SETUP.md)

</details>

<details>
<summary><strong>从社区源码本地构建（AGPL-3.0）</strong></summary>

需要本机已安装 Node.js 与 npm。请注意：本公开仓库存放 AGPL-3.0 社区版源码，GitHub Releases 发布的官方预构建安装包包含永久免费本地层与可选商业 Pro 功能。

```bash
git clone https://github.com/GravityPoet/ChordVox.git
cd ChordVox
npm install
npm run dev
```

更多历史技术文档见 [`docs/README_LEGACY.md`](./docs/README_LEGACY.md) 与 [`CHANGELOG.md`](./CHANGELOG.md)。

</details>

---

## 隐私安全与许可

- **按模式隔离的隐私边界：** 本地模式下音频完全在本机处理、零上传；云端语音识别与云端 AI 仅在你主动配置后启用。本地转写历史采用静态加密存储（在支持的系统上限制为 `0600` 权限）；诊断遥测默认可选且过滤原始输入内容。详见 [隐私政策](https://chordvox.com/privacy?utm_source=github&utm_medium=readme_zh&utm_campaign=footer) 与 [`docs/legal/PRIVACY.md`](./docs/legal/PRIVACY.md)。
- **开源协议与商业授权：**
  - 公开仓库 `GravityPoet/ChordVox` 社区版源码基于 **[AGPL-3.0](./LICENSE)** 开源。
  - 官方预构建客户端包含永久免费本地层与可选商业 Pro 能力，适用 [ChordVox 服务条款](https://chordvox.com/terms?utm_source=github&utm_medium=readme_zh&utm_campaign=footer)。
  - 如需**商业双重授权**（闭源集成、免除 AGPL-3.0 传染义务）或**企业多席位采购**，请联系 gravitypoet&#64;icloud.com。
  - 第三方开源致谢：[`NOTICE`](./NOTICE) · [`OPEN_SOURCE_NOTICES.txt`](./resources/legal/OPEN_SOURCE_NOTICES.txt)。

## 社群与支持

- **Telegram 频道：** [t.me/chordvox6](https://t.me/chordvox6) — 版本更新、使用技巧与反馈
- **问题反馈与需求建议：** [GitHub Issues](https://github.com/GravityPoet/ChordVox/issues)
- **商业授权与购买支持：** gravitypoet&#64;icloud.com

<details>
<summary><strong>扫码加入 ChordVox QQ 交流群</strong></summary>

<p align="center">
  <img src="assets/chordvox-qq-group-qr.jpg" alt="ChordVox QQ 交流群二维码" width="180" />
</p>

</details>

<div align="center">

<br />

<a href="#60-秒快速上手"><img src="https://img.shields.io/badge/%E5%85%8D%E8%B4%B9%E4%B8%8B%E8%BD%BD-macOS%20%C2%B7%20Win%20%C2%B7%20Linux-0071e3?style=for-the-badge&logo=github" alt="免费下载" /></a>
&nbsp;
<a href="https://chordvox.com/?lang=zh&utm_source=github&utm_medium=readme_zh&utm_campaign=footer_cta#pricing"><img src="https://img.shields.io/badge/%E8%A7%A3%E9%94%81%20Pro-%C2%A521%2F%E6%9C%88%E8%B5%B7-6366f1?style=for-the-badge" alt="解锁 Pro" /></a>

</div>

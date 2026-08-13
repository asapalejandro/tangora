# Tangora

**Fast, private voice dictation — fully on-device. Talk to your computer; nothing you say leaves it.**

## The story

In 1923, a man named Albert Tangora sat down at a manual typewriter in front of a crowd and typed **147 words per minute — sustained, for a full hour.** It still stands as one of the great records of human–machine speed. For the next century, Tangora's hands were the ceiling: no matter how fast you could think, that was as fast as thought became text.

Here's the thing, though: you already beat him, every day. You just do it *out loud*. Most people type 40–60 words per minute — and speak at 150 or more. The fastest input device you own is the one you were born with.

So I wanted to talk to my computer. Simple wish. But every tool I looked at came with the same fine print: *your voice gets processed on our servers.* And I couldn't get past that. Your voice is a biometric — it identifies you as surely as a fingerprint. My workdays are full of things that shouldn't leave the room: client names, unreleased plans, half-formed ideas rambled at a text field. Streaming all of that to someone else's cloud, forever, in exchange for convenience? That's a bad trade. I wanted the convenience *without* the trade — dictation that works on a plane, in a locked-down site, on day one of an NDA. Which meant one hard requirement: **everything runs on the machine. No accounts, no audio uploads, no telemetry. Ever.**

For years that wish was technically naive. Then, quietly, it stopped being naive: open-weight speech models got small enough and good enough to run on a laptop — [IBM Granite Speech](https://huggingface.co/ibm-granite), Apache 2.0, transcribing faster than real time on ordinary consumer hardware. The whole cloud apparatus became optional. Somebody just had to put the pieces together.

And the name? That's the part I love most. In the 1980s, IBM Research built one of the first real speech-recognition systems — 20,000 words, hidden Markov models, genuinely ahead of its time — and named it **Tangora**, after the fastest typist who ever lived. The name was a promise: *someday, you'll beat him by talking.* The machine of that era wasn't ready; you had to train it for twenty minutes and speak. one. word. at. a. time. But the promise was right — it was just forty years early.

This app is that promise, kept. On your machine, and no one else's.

> ℹ️ **Tangora is a community open-source project, not an official IBM product.** It's maintained by an IBM employee in a personal capacity, builds on excellent open source (see Attribution), and uses openly licensed models. No IBM warranty, support, or endorsement implied.

## What it does

Hold a hotkey. Talk. Release. Your words appear wherever your cursor is — any app, any text field.

- **Private by architecture** — audio is transcribed on-device and deleted; there is no server side
- **Free, actually** — no trial minutes, no Pro tier, no account; the models are openly licensed
- **Fast** — Granite Speech and Parakeet run faster than real time on Apple Silicon
- **Open source** — MIT, forkable, auditable; read every line that touches your voice

## Install (macOS, Apple Silicon)

1. Download the latest `.dmg` from [Releases](https://github.com/asapalejandro/tangora/releases)
2. Drag **Tangora.app** to Applications
3. First launch: **right-click → Open** (builds are not yet notarized), then grant **Microphone** and **Accessibility** permissions
4. In onboarding, pick a model — **Granite Speech 4.1 2B** (accuracy) or **Parakeet** (speed) are both great defaults
5. Hold the hotkey and talk. That's it — go beat Albert.

## Where your data goes

Audio is captured, transcribed **locally**, and deleted per your retention settings. Transcription history lives on your disk, only as long as you configure. The app touches the network for exactly one thing: downloading models you ask for. That's the whole disclosure, one paragraph long, because there's nothing else to disclose.

## Development

Prereqs: [Rust](https://rustup.rs), [Bun](https://bun.sh), CMake.

```bash
bun install
bun run tauri dev     # run in dev mode
bun run tauri build   # produce Tangora.app + .dmg
```

Architecture notes: [AGENTS.md](AGENTS.md) (inherited from upstream Handy).

## Contact

Alejandro Palumbo · [Issues](https://github.com/asapalejandro/tangora/issues)

## Attribution

Tangora stands on the shoulders of excellent open source:

- **[Handy](https://github.com/cjpais/Handy)** by CJ Pais and contributors (MIT) — the application foundation this fork builds on. If you love the core dictation experience, consider [supporting upstream](https://handy.computer/donate).
- **[IBM Granite](https://huggingface.co/ibm-granite)** speech models (Apache 2.0)
- **[ggml](https://github.com/ggml-org/ggml)** / transcribe.cpp by Georgi Gerganov and contributors (MIT) — the on-device inference engine
- **[Silero VAD](https://github.com/snakers4/silero-vad)**, **[NVIDIA Parakeet](https://huggingface.co/nvidia)** (CC-BY-4.0), and the wider local-AI ecosystem
- **[IBM Carbon](https://carbondesignsystem.com/)** design system and **[IBM Plex](https://github.com/IBM/plex)** type (Apache 2.0 / OFL)

Full notices: [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md) · License: MIT ([LICENSE](LICENSE)), upstream copyright preserved.

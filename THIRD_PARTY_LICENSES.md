# Third-Party Licenses

Tangora is a fork of Handy and distributes or depends on the following third-party software and models. Full license texts are available at the linked sources; upstream license files are preserved in this repository where required.

| Component | Author / Origin | License | Role |
|---|---|---|---|
| [Handy](https://github.com/cjpais/Handy) | CJ Pais and contributors | MIT | Application foundation (this repo is a fork; see LICENSE) |
| [ggml](https://github.com/ggml-org/ggml) / transcribe.cpp | Georgi Gerganov and contributors | MIT | On-device ML inference engine |
| [transcribe-rs](https://crates.io/crates/transcribe-rs) | Handy project | MIT | ONNX speech recognition runtime |
| [IBM Granite Speech models](https://huggingface.co/ibm-granite) | IBM | Apache 2.0 | Speech-to-text models (downloaded at user request) |
| [NVIDIA Parakeet models](https://huggingface.co/nvidia) | NVIDIA | CC-BY-4.0 | Speech-to-text models (downloaded at user request) — attribution required and given here |
| [OpenAI Whisper models](https://github.com/openai/whisper) | OpenAI | MIT | Speech-to-text models (downloaded at user request) |
| [Silero VAD](https://github.com/snakers4/silero-vad) | Silero Team | MIT | Voice activity detection model (bundled) |
| [Carbon Design System](https://github.com/carbon-design-system/carbon) (@carbon/react, @carbon/icons-react) | IBM | Apache 2.0 | UI components |
| [IBM Plex](https://github.com/IBM/plex) | IBM | OFL 1.1 | Typefaces |
| [Tauri](https://tauri.app) | Tauri Programme / CrabNebula | MIT/Apache 2.0 | Application framework |
| [Lucide](https://lucide.dev) | Lucide contributors | ISC | Icons (legacy views) |

Rust crate and npm package dependencies carry their own licenses (predominantly MIT/Apache-2.0); see `src-tauri/Cargo.toml` and `package.json` for the dependency graphs.

The Handy name, logo, and brand assets are not open source and are not used by Tangora. The Tangora name refers to IBM Research's 1980s speech-recognition project and to Albert Tangora; this project is not an official IBM product.

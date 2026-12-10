<p align="center">
  <img src="frontend/src/editor/core/assets/brand/modern-logo/logo512.png" width="110" alt="BB PDF Editor Logo" />
</p>

<h1 align="center">BB PDF Editor</h1>

<p align="center">
  <strong>A free, open-source, no-login PDF editor for Web, macOS, and Windows.</strong><br />
  Built purely on the MIT-licensed core of <a href="https://github.com/Stirling-Tools/Stirling-PDF">Stirling-PDF</a>.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT" />
  <img src="https://img.shields.io/badge/Java-25-orange.svg" alt="Java 25" />
  <img src="https://img.shields.io/badge/Desktop-Tauri%20v2-24C8D8.svg" alt="Tauri v2" />
  <img src="https://img.shields.io/badge/Platform-Web%20%7C%20macOS%20%7C%20Windows-lightgrey.svg" alt="Platform: Web | macOS | Windows" />
  <img src="https://img.shields.io/badge/Login-Not%20Required-brightgreen.svg" alt="No Login Required" />
</p>

---

## Why BB PDF Editor?

- **100% Free & MIT Open-Source Core** — Compiled with `DISABLE_ADDITIONAL_FEATURES=true` and frontend `--mode core` so only MIT-licensed components are built and shipped.
- **Zero Login / Zero Account Walls** — Opens straight into the PDF workspace with no sign-in screens, no account menus, and no telemetry prompts.
- **Local & Private** — Runs completely on your machine (as a local web server or native desktop app) so your PDFs never leave your device.
- **Cross-Platform** — Run as a browser app on `http://localhost:8080`, as a native macOS app (`BB.app` / `.dmg`, settable as your default PDF viewer), or on Windows (`BB.exe` / NSIS installer).

---

## Core PDF Tools

| Category | Capabilities |
| :--- | :--- |
| **View & Edit** | Read PDFs, edit text, annotate, highlight, draw, add comments, manage table of contents |
| **Organize Pages** | Merge, split, rotate, reorder, delete, crop, multi-page layout, scale pages |
| **Convert** | PDF ↔ Images, PDF ↔ Word / Office, HTML / Markdown to PDF, PDF/A |
| **Optimize & Repair** | Compress PDFs, remove blank pages, sanitize, inspect PDF metadata & info |
| **Sign & Security** | Add signatures, certificate signing, watermark, redact, add/remove passwords & permissions |
| **Forms & OCR** | Fill interactive PDF forms, flatten forms, OCR text recognition *(with optional Tesseract/OCRmyPDF)* |

---

## Quick Start

### Prerequisites
- **Java 25** (auto-provisioned by Gradle toolchain if absent)
- **Node.js 20+** & **npm**
- **Go Task** (`task`) — e.g. `brew install go-task` on macOS
- **Rust + Cargo** *(only needed for Tauri desktop builds)*
- **Optional system tools** *(for OCR, Ghostscript, and qpdf endpoints)*: `ghostscript`, `qpdf`, `tesseract`, `ocrmypdf`

### 1. Run as a Local Web Server (`http://localhost:8080`)

```bash
cd frontend && npm install && cd ..
DISABLE_ADDITIONAL_FEATURES=true ./gradlew :stirling-pdf:bootJar -PbuildWithFrontend=true -PfrontendMode=core -PnoSpotless
java -jar app/core/build/libs/stirling-pdf-3.5.0.jar
```

Open **[http://localhost:8080/](http://localhost:8080/)** in your browser.

### 2. Build the Native Desktop App (Tauri)

```bash
task desktop:prepare
cd frontend
npx tauri build --config '{"bundle":{"createUpdaterArtifacts":false}}'
```

- **macOS**: Produces `BB.app` and `BB_3.5.0_aarch64.dmg` under `frontend/src-tauri/target/release/bundle/`.
- **Windows**: Cross-compile from macOS with `cargo-xwin` + `llvm` + `nsis` (`x86_64-pc-windows-msvc`) or build natively on Windows to produce `BB.exe` and the NSIS setup installer.

> **Prebuilt Installers:** Check the [**Releases**](https://github.com/Babajan-B/PDF-Editor/releases) page for macOS (`.dmg`) and Windows (`-Setup.exe`) builds.

---

## Project Structure

```text
.
├── app/
│   ├── common/          # Shared backend models, configuration & PDF utilities (MIT)
│   └── core/            # Spring Boot PDF API server & controllers (MIT)
├── frontend/
│   ├── src/editor/core/ # React + Vite PDF editor UI (--mode core, MIT)
│   └── src-tauri/       # Tauri v2 desktop wrapper, icons & bundled JRE launcher (MIT)
├── configs/             # Runtime server settings (no-login, BB branding)
└── LICENSE              # Root MIT License notice
```

---

## Attribution & License

- **Developed by:** **Babajan Banaganapalli**
- **Modified from:** [Stirling-PDF](https://github.com/Stirling-Tools/Stirling-PDF) (`v3.5.0`)
- **License:** Provided under the **MIT License** — see [LICENSE](LICENSE) (`Copyright (c) 2025 Stirling PDF Inc.`). All core builds in this project (`DISABLE_ADDITIONAL_FEATURES=true` and `--mode core`) exclude proprietary/commercial modules and remain free and open-source under MIT.

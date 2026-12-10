<h1 align="center">BB PDF Editor</h1>

<p align="center">
  A free, open-source, no-login PDF editor for Web, macOS, and Windows — built on the MIT-licensed core of <a href="https://github.com/Stirling-Tools/Stirling-PDF">Stirling-PDF</a>.
</p>

<p align="center">
  <strong>Developed by Babajan Banaganapalli · Modified from Stirling-PDF (v3.5.0, MIT License)</strong>
</p>

## Key Features

- **100% Free & Open-Source (MIT Core)** — Built with `DISABLE_ADDITIONAL_FEATURES=true` and frontend `--mode core`.
- **No Login Required** — Opens directly into the PDF editor with no sign-in prompts or account walls.
- **Cross-Platform** — Run locally as a self-hosted web server (`http://localhost:8080`) or as a native desktop app for macOS (`BB.app` / `.dmg`) and Windows (`BB.exe` / NSIS installer).
- **Full PDF Toolkit** — View, edit text, annotate, merge, split, rotate, compress, convert, sign, redact, watermark, and more.

## Quick Start (MIT-Only Build)

### Web Server
```bash
DISABLE_ADDITIONAL_FEATURES=true ./gradlew :stirling-pdf:bootJar -PbuildWithFrontend=true -PfrontendMode=core -PnoSpotless
java -jar app/core/build/libs/stirling-pdf-3.5.0.jar
```
Then open `http://localhost:8080/`.

### Desktop App (Tauri)
```bash
task desktop:prepare
cd frontend
npx tauri build
```

## License & Attribution

- Core application and desktop shell are provided under the **MIT License** (see [LICENSE](LICENSE), `Copyright (c) 2025 Stirling PDF Inc.`).
- Modified and maintained as **BB PDF Editor** by **Babajan Banaganapalli**.

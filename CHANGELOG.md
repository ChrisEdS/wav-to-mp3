# Changelog

## 1.1.0

- Desktop app for macOS. The same local server runs inside Electron, with a bundled ffmpeg and update checks against GitHub Releases.
- The first desktop release ships macOS installers. Windows and Linux installers are not part of 1.1.0.
- A later version tag builds macOS, Windows, and Linux installers in GitHub Actions and attaches them to the release.

## 1.0.0

- Convert WAV files to MP3 on this computer, using local ffmpeg.
- Open in English, and switch to German from the header. The choice is remembered.
- Choose 128, 192, 256, or 320 kbps. 320 is the default.
- Download one file, or save every finished MP3 in a single ZIP.
- Keep the work on localhost. Nothing is uploaded.

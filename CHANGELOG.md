# Changelog

## 1.2.1

- Publish the desktop installers from the release Action. The 1.2.0 tag did not produce a release: the Windows ffmpeg download could not be moved into place, the Linux packages needed an author email, and the macOS build tried to publish before the release job.

## 1.2.0

- Convert FLAC files to MP3 as well as WAV. Other files are still refused.

## 1.1.1

- Ad-hoc sign the macOS app so a downloaded copy opens. 1.1.0 was missing the bundle signature, and macOS reported the app as damaged.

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

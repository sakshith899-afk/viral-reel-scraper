# Codex Counter

A minimal browser extension inspired by Claude Counter for Codex conversations in ChatGPT.

## Features

- Approximate token count for the current conversation, with a progress bar against a 200k token context window.
- Cache timer estimate based on the last locally observed conversation growth.
- Local 5-hour and 7-day usage bars based on token deltas seen in your browser.
- Privacy-first implementation: all state is stored in `localStorage`; there are no external requests or tracking.

## Install in Chrome / Edge / Chromium

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Click **Load unpacked** and select this `codex-counter` folder.
4. Open a Codex conversation on `chatgpt.com`.

## Notes

Codex does not expose the same browser-readable native usage endpoints that Claude Counter uses on `claude.ai`, so this version intentionally labels usage as local estimates. It counts visible conversation text from the page DOM and tracks local deltas per conversation URL.

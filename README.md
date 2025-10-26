## Twitter Interests Cleaner

Quickly uncheck all your X (Twitter) interests in bulk. Useful if you want to clean up your data or start fresh.

Note: you must be able to open your browser's developer tools (Console) to run the script.

### What it does

The script finds all checked interest boxes on the X interests page and clicks them one-by-one with a 10‑second pause between actions to avoid rate limits.

### Install

Download `uncheck_x_interests.js` or copy the script into your clipboard.

### How to use (Chrome / Safari)

1. Open: https://x.com/settings/your_twitter_data/twitter_interests
2. Open Developer Tools → Console using the appropriate shortcut:
   - Chrome (Mac): Cmd + Option + I
   - Chrome (Windows/Linux): Ctrl + Shift + I
   - Safari (Mac): Cmd + Option + I — if you don't see the Console, enable Web Inspector in Safari Preferences → Advanced → "Show Develop menu".
3. Paste the script into the Console and press Enter.
4. The script will start unchecking boxes (≈ one every 10 seconds).

To stop: refresh the page (Cmd+R / Ctrl+R).

### How long will it take?

It runs at roughly 1 interest per 10 seconds. So N interests ≈ N × 10 seconds (100 interests ≈ 16–17 minutes).

### Why the delay?

X/Twitter limits how fast changes can be made. The 10‑second pause reduces the chance of rate-limit errors.

### Troubleshooting

- Not working? Check you're on the correct page and that you pasted the whole script.
- Console shows errors? X sometimes returns errors even when the action succeeds — this is expected.
- To cancel, refresh the page.

### Disclaimer

This script was created by Claude Sonnet 4.5. The author validated it on his own Twitter account, successfully unchecking ~400 interests. Use the script at your own risk — no warranty is provided.

# Ghani IPTV — GitHub Pages Web Player

A simple HLS (.m3u8) IPTV player you can host on **GitHub Pages**. Uses **hls.js** in the browser and a dropdown loaded from `channels.json`. Also supports a custom URL input.

## 🚀 Deploy
1. Create a new repo on GitHub (e.g., `ghani-iptv`).
2. Upload all files from this folder (`index.html`, `styles.css`, `app.js`, `channels.json`).
3. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch** → Branch `main`, Folder `/ (root)`.
4. Open the Pages URL GitHub shows.

## ▶️ Use
- Pick a channel in the dropdown, or paste a `.m3u8` URL and click **Load URL**.
- Works best in modern browsers (Chrome/Edge/Firefox). On iOS, Safari plays HLS natively.

## 📝 Legal & CORS Notes
- Only use streams you are **legally allowed** to view and embed. Many commercial IPTV streams are copyrighted and/or geofenced.
- Some hosts block cross‑origin requests (CORS). If a legal stream fails to load due to CORS, you’ll need the stream owner to enable CORS, or host through your own proxy (e.g., a Cloudflare Worker) that you control.

## 🔧 Customizing channels
Edit `channels.json` and add items like:
```json
[
  { "name": "My Channel", "url": "https://example.com/live/playlist.m3u8", "country":"", "note": "" }
]
```

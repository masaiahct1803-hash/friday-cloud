# FRIDAY Cloud Edition — Website + Installable PWA

This project is designed to be deployed entirely through a browser. You do not need Python,
Node.js, a local server, or local software installation.

## What works
- Responsive futuristic web dashboard.
- Installable Progressive Web App (PWA), where supported by the browser.
- Cloud AI chat through a Vercel serverless function and OpenAI API.
- Browser speech-to-text where supported (Chrome/Edge support varies by device).
- Browser text-to-speech.
- Conversation history stored in this browser using localStorage.
- Offline shell caching for the interface; AI chat still requires internet.

## Deploy without installing software
1. Create a GitHub account if you do not already have one.
2. In GitHub, create a new repository named `friday-cloud`.
3. Choose **Add file → Upload files** and upload all files and folders from this project.
   Make sure `api/chat.js` remains inside the `api` folder.
4. Commit the files.
5. Create/sign in to a Vercel account and choose **Add New → Project**.
6. Import the `friday-cloud` GitHub repository.
7. In Vercel project settings, open **Environment Variables** and add:
   - Name: `OPENAI_API_KEY`
   - Value: your own API key from the AI provider
   - Optional: `OPENAI_MODEL` = `gpt-4.1-mini`
8. Deploy. Open the generated HTTPS address.

## Install it like an app
- On desktop Chrome/Edge: open the deployed HTTPS site, then use the Install app icon/menu if offered.
- On Android Chrome: menu → Add to Home screen / Install app.
- On iPhone/iPad Safari: Share → Add to Home Screen.
Install availability depends on browser and platform.

## Important limitations and safety
- Never put your API key in `app.js`, `index.html`, or any browser-visible file.
- The key is stored as a server-side Vercel environment variable.
- API usage may incur charges; set a budget/usage limit with your provider.
- This starter does not have an always-listening wake word. Voice input is activated by tapping the microphone.
- Browser memory is device-local, not synced between devices and not a cloud database.
- This build does not control Windows applications or access your files. Browser-only operation cannot safely provide unrestricted computer control.
- No live web-search tool is wired into this starter; the model should not claim it searched the internet.
- Add authentication, rate limiting, and abuse protection before making a public deployment for other users.
- Do not upload private or sensitive information unless you understand the service's data handling.

## Project structure
- `index.html` — interface
- `styles.css` — futuristic responsive design
- `app.js` — chat, voice, browser memory and PWA install handling
- `api/chat.js` — secure server-side AI proxy
- `manifest.webmanifest` and `sw.js` — installable/offline app support

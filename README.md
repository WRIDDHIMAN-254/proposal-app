# WillYouBeMine 💍 (Cinematic Edition)

A cinematic, interactive, and offline-capable Progressive Web App (PWA) to propose to your special someone.

## Features
- **Cinematic Experience**: Smooth scroll animations, typewriter effects, and romantic visuals.
- **Interactive Sections**: Relationship timeline, "Why You" cards, and a fun contract.
- **Secret Mode**: Toggle to reveal a personalized nickname.
- **Background Music**: Optional music player (requires adding your own mp3).
- **Privacy First**: No tracking, no APIs. Replies are saved locally.

## How to Run Locally

### Option 1: Python (Recommended)
```bash
python -m http.server 8000
```
Open [http://localhost:8000](http://localhost:8000).

### Option 2: Node.js
```bash
npx serve .
```

## Customization Guide

### 1. Change the Proposal Message
Open `index.html` and edit the text inside `<span class="typewriter-text">`.

### 2. Change the Nickname (Secret Mode)
Open `app.js` and find this line:
```javascript
const nicknameText = "I can’t imagine a future without you, Aish. Will you be mine — forever? 💍";
```
Replace `Aish` with her actual nickname.

### 3. Add Background Music
1. Find a nice MP3 file (royalty-free or personal).
2. Rename it to `music.mp3`.
3. Place it in the `assets/` folder, replacing the placeholder file.

### 4. Edit Timeline & Cards
Open `index.html` and look for the sections:
- `<section class="timeline">`: Edit the `<h3>` and `<p>` tags for timeline events.
- `<section class="reasons">`: Edit the text inside the cards.
- `<section class="contract">`: Edit the `<li>` items for the contract.

### 5. Change Colors
Open `styles.css` and modify the `:root` variables:
```css
:root {
    --primary-color: #d81b60; /* Main pink color */
    --accent-color: #880e4f;  /* Darker text color */
}
```

## Deployment (GitHub Pages)

1. Create a new repository on GitHub.
2. Upload all files (`index.html`, `styles.css`, `app.js`, `manifest.json`, `service-worker.js`, `assets/`).
3. Go to **Settings** > **Pages**.
4. Select `main` branch and `/root` folder.
5. Save and share the generated link!

## Privacy Note
Any text typed in the "Yes" reply box is stored in `localStorage` on the device. It is never sent to any server.

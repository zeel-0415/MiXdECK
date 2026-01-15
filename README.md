# 🎧 MixDeck

**MixDeck** is a professional, web-based **dual-deck DJ mixer** built on top of the **YouTube IFrame API**.  
It allows DJs and developers to load, mix, and transition between two YouTube tracks in real time using a hardware-inspired interface.

This project is designed as a **performance-style DJ mixer**, not a playlist player.

---

## 🚀 Live Demo
> (Add your deployed URL here)

---

## ✨ Features

### 🎛 Core DJ Features
- Dual decks (Deck A & Deck B)
- Simultaneous playback of two YouTube tracks
- Equal-power professional crossfader
- Per-deck gain control
- Master volume control
- Visual VU meters
- Cue button (DJ headphone simulation)
- Jog wheel with animated rotation
- Track countdown timer
- Active deck highlighting

### 📦 Queue System
- Add tracks using YouTube URLs
- Queue up to 3 tracks
- Load tracks into Deck A or Deck B
- Clean, Rekordbox-style queue UI

### 🎨 UI / UX
- Dark, hardware-inspired DJ interface
- Pioneer / DJM / CDJ-style layout
- Subtle animated background
- Always-visible 3-column layout  
  **[ Deck A | Mixer | Deck B ]**
- Responsive scaling (desktop, tablet, mobile)
- Touch-friendly controls

---

## 🧠 Technical Architecture

### 🧩 DeckContext (Audio Brain)
- Centralized audio & mixer logic
- Equal-power crossfade math
- Safe volume application (prevents audio dropouts)
- Handles YouTube buffering & network instability
- Prevents one deck from muting the other

### 🎚 DeckUI
- Individual deck logic
- YouTube loading & playback
- Play / Pause / Cue handling
- Jog wheel animation
- Gain & BPM visuals
- Track end detection

### 🎛 MixerUI
- Crossfader
- Master volume
- VU meters
- Clean separation from deck logic

### 📦 Queue
- YouTube URL validation
- Duplicate prevention
- Deck-targeted loading
- Minimal, professional UI

---

## ⚠️ Important Technical Notes (Read This)

### YouTube Limitations
Because MixDeck uses the **YouTube IFrame API**:

- ❌ Real waveform analysis is not possible
- ❌ True scratching / time-stretching is not possible
- ❌ Background playback on mobile browsers is not supported
- ❌ Audio EQ (low/mid/high) cannot be applied

### What MixDeck Does Instead
- Uses **visual waveforms** (time-independent)
- Uses **controlled volume mixing**
- Recovers smoothly from buffering & network drops
- Behaves like a **performance DJ tool**, not a DAW

These limitations are imposed by **browsers and YouTube**, not the application.

---

## 📱 Mobile Behavior

- Same DJ layout as desktop:  
  **[ Deck A | Mixer | Deck B ]**
- Scales responsively (no layout breaking)
- Touch-friendly controls
- Playback works while the tab is active

> ⚠️ Background playback is restricted by mobile browsers and YouTube.

---

## 🛠 Tech Stack

- **React** (Vite)
- **YouTube IFrame API**
- **CSS (Custom, no UI framework)**
- **Context API** for audio state

---

## 📁 Project Structure

src/
├── components/
│ ├── DeckUI.jsx
│ ├── MixerUI.jsx
│ ├── Queue.jsx
│ ├── DeckWaveFormVideo.jsx
│
├── context/
│ └── DeckContext.jsx
│
├── utils/
│ └── youtube.js
│
├── App.jsx
├── main.jsx
└── styles.css

yaml
Copy code

---

## ▶️ Running Locally

```bash
npm install
npm run dev
Open:

arduino
Copy code
http://localhost:5173
🎯 Project Positioning
MixDeck is best described as:

A YouTube-based DJ performance mixer for live track blending and transitions.

Ideal Use Cases
Developer portfolios

UI/UX demonstrations

Web audio architecture examples

DJ controller concept projects

Performance-oriented web apps

👤 Author
Akil Pathan
Full-Stack Developer
Mumbai, India

React • Node.js • Web Audio • UI Engineering

Open to remote & international opportunities

📜 License
This project is for educational and portfolio use.
All audio/video content is streamed directly from YouTube and remains the property of its respective owners.
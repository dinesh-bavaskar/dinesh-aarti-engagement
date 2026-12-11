# Dinesh ❤️ Aarti — 3D Animated Engagement Invitation

A bespoke, responsive, luxury 3D engagement invitation web application built with **React**, **Vite**, **Tailwind CSS**, **Three.js / React Three Fiber**, **GSAP**, **Framer Motion**, and **Lucide Icons**.

## Features

- **3D Opening Lace Gatefold Card**: Interactive WebGL laser-cut filigree lace gatefold invitation tied with a 3D champagne-ivory satin ribbon & bow, couple diamond peekaboo window, untying & swinging gatefold door animation, floating 3D lavender petals, and golden sparkles.
- **Our Engagement (3D Invitation Card)**: Luxury ivory paper card with pastel purple, lavender, sage green, and brushed gold foil borders, animated botanical floral corners, pointer-driven 3D tilt, gatefold reveal, and 3D card flip to inspect the keepsake crest.
- **3D Couple Diorama (`Dinesh & Aarti`)**: Stylized Three.js 3D couple illustration inside a lavender rose & sage-leaf circular arch with orbiting 3D hearts and golden dust particles.
- **Event Details & Live Countdown**: Live animated countdown to **Tuesday, December 15, 2026 at 12:00 PM IST**, with Google Calendar and `.ics` calendar export.
- **Venue & Google Maps Integration**: Dedicated venue showcase for **Shree Gajanan Maharaj Janmstan Pratishthan Shreeshretra Thad** with embedded Google Maps centered on the exact venue pin, one-tap Google Maps navigation (`https://maps.app.goo.gl/LGNZpCuNQLuVTF1C6`), and address copy.
- **Romantic Instrumental Music Engine**: Built-in Web Audio API chamber synthesizer (felt piano, harp arpeggios, warm pad, and stereo reverb) that starts on visitor interaction with smooth fade-in/fade-out and a Music ON/OFF toggle.

## Project Structure

```text
src/
├── assets/
│   └── couple-3d.jpg
├── components/
│   ├── floral/
│   │   ├── FloralCorner.jsx
│   │   ├── FloralDivider.jsx
│   │   ├── InviteCoupleCrest.jsx
│   │   └── LaceGatefoldOverlay.jsx
│   ├── sections/
│   │   ├── WelcomeEnvelope.jsx
│   │   ├── MainInvitation.jsx
│   │   ├── CoupleSection.jsx
│   │   ├── EventDetails.jsx
│   │   ├── VenueSection.jsx
│   │   └── ClosingSection.jsx
│   ├── three/
│   │   ├── AmbientPetalsCanvas.jsx
│   │   ├── Envelope3DCanvas.jsx
│   │   └── Couple3DCanvas.jsx
│   └── ui/
│       ├── MusicControl.jsx
│       └── NavigationDots.jsx
├── data/
│   └── invitationData.js
├── utils/
│   └── musicEngine.js
├── App.jsx
├── index.css
└── main.jsx
```

## Setup & Commands

```bash
# Install dependencies (if not already installed)
npm install

# Run local development server
npm run dev

# Build optimized production bundle
npm run build

# Preview production build
npm run preview
```

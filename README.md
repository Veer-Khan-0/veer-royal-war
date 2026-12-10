# VEER ROYAL WAR — Multiplayer Prototype

This is a starter project for a real-human online 3D multiplayer arena. It is not a finished PUBG/Free Fire-scale game yet.

## Run locally
1. Install Node.js (LTS).
2. Open a terminal in this folder.
3. Run `npm install`
4. Run `npm start`
5. Open `http://localhost:8080` in a browser. (For the current prototype, serve the `public` folder with any static web server, or use the provided server message and open `public/index.html` directly.)
6. In the game, connect to `ws://localhost:8080`.
7. Open a second browser/device on the same computer/network and connect another player.

## Make it available online
Deploy `server.js` to a Node.js host that supports persistent WebSocket connections. Serve `public/index.html` over HTTPS and enter the secure WebSocket URL (`wss://your-server-address`) in the game.

## Current prototype features
- 3D island arena, buildings, trees, road, third-person player avatars
- Real players connected through a WebSocket server (not AI bots)
- Live player movement synchronization
- Player names, join/leave events, simple shrinking zone indicator
- Mobile touch controls and desktop keyboard controls
- Arcade energy-tag event and dash button

## Important limitations
- This is a multiplayer networking prototype, not a complete battle royale.
- The server currently synchronizes player movement and events. It does not yet implement full matchmaking, accounts, squads, inventory persistence, authoritative combat, anti-cheat, voice chat, or production security.
- The current client uses Three.js from a CDN, so internet access is needed.
- Do not expose an unprotected development server to the public internet. A production release needs authentication, rate limits, validation, HTTPS/WSS, monitoring, and load testing.
- PUBG and Free Fire are trademarks of their respective owners. This project uses original placeholder assets and does not copy their maps, characters, or branding.

# CS2GSI

A real-time dashboard for Counter-Strike 2 Game State Integration (GSI), built with Next.js, Express, and Socket.io.

## Features
- Receives live game state updates from CS2 via GSI HTTP POSTs
- Broadcasts updates to connected web clients using Socket.io
- Modern dashboard UI with player stats, map info, round info, and more
- Health check endpoint for server monitoring

## Tech Stack
- **Frontend:** Next.js, React, Tailwind CSS
- **Backend:** Express.js, Socket.io
- **Other:** Body-parser, HTTP server

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn

### Installation
1. Clone the repository:
   ```bash
   git clone <MyProjectRepo>
   cd CS2GSI
   ```
2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

### Running the Server
1. Start the backend server:
   ```bash
   cd server
   node index.js
   ```
   The server will run on `http://localhost:5000` by default.

### Running the Frontend
1. Start the Next.js app:
   ```bash
   npm run dev
   ```
   The app will run on `http://localhost:3000` by default.

## CS2 GSI Setup
1. Configure your CS2 GSI to POST game state updates to:
   ```
   http://<your-server-ip>:5000/api/gsi
   ```
2. The server will broadcast updates to all connected dashboard clients.

## API Endpoints
- `POST /api/gsi` — Receives game state updates from CS2
- `GET /health` — Health check endpoint

## Project Structure
- `app/` — Next.js app and pages
- `components/` — React components (dashboard, UI, etc.)
- `server/` — Express backend and Socket.io server
- `public/` — Static assets
- `styles/` — Global styles

## License
MIT

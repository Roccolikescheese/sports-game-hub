# Multi-Sport Game Hub 🏆

A comprehensive Chromebook-friendly sports game featuring multiple professional and college sports with realistic team rosters, tournament modes, and referee systems.

## Features

- **6 Major Sports**:
  - ⚽ Football (Soccer)
  - 🏀 Basketball
  - 🏈 American Football
  - ⚾ Baseball
  - 🏒 Hockey
  - 🎾 Tennis

- **Professional & College Versions**
  - NCAA Division I, II, III
  - MLS, NBA, NFL, MLB, NHL, ATP/WTA
  - Full team rosters with real player data
  - Authentic college teams across all divisions

- **Game Modes**
  - Tournament Mode (single/double elimination)
  - League Mode
  - Referee/Commentary Mode
  - Quick Play
  - Career Mode

- **Technical Features**
  - Optimized for Chromebook (Web-based)
  - High-quality player models and animations
  - Real-time scoring and statistics
  - Referee decision system with instant replay
  - Dynamic weather system
  - Commentary and crowd audio

## Technology Stack

- **Frontend**: React.js + Pixi.js for rendering
- **Backend**: Node.js + Express
- **Database**: JSON-based (scalable to MongoDB)
- **Optimization**: Optimized for low-spec Chromebook (Intel Celeron/4GB RAM)

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/Roccolikescheese/sports-game-hub.git
   cd sports-game-hub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   Navigate to `http://localhost:3000`

## Project Structure

```
sports-game-hub/
├── public/
├── src/
│   ├── components/
│   ├── sports/
│   ├── modes/
│   ├── data/
│   └── utils/
├── server/
├── data/
└── package.json
```

## Roadmap

- [x] Project structure setup
- [ ] Core game engine
- [ ] Sport mechanics (Football, Basketball, etc.)
- [ ] Tournament mode
- [ ] Referee system
- [ ] Player models
- [ ] College database

## License

MIT License

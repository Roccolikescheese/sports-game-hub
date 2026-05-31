# 🏆 March Madness Tournament System

## Overview

The Sports Game Hub now includes a comprehensive March Madness tournament system that allows teams from **all 7 divisions** to compete together:

- **NCAA Division I** - 362 teams
- **NCAA Division II** - 303 teams  
- **NCAA Division III** - 419 teams
- **NJCAA Division I** - 185 teams
- **NJCAA Division II** - 157 teams
- **NJCAA Division III** - 105 teams
- **CCCAA** - 105 teams

**Total: 1,631 teams**

## Features

### ✅ Cross-Division Matchups
- Any team can play any other team regardless of division
- Strength-based multipliers for realistic matchups
- D1 teams have slight advantage, but any team can win

### ✅ Custom Tournament Selection
- Pick any teams from any divisions
- Create single-elimination brackets
- Automatic bracket generation
- Multiple round support (First Round → Finals)

### ✅ Tournament Types
- **Single Elimination** - Standard March Madness format
- **Custom Brackets** - Create tournaments with any number of teams
- **Round Names** - Automatically named (First Round, Sweet Sixteen, etc.)

### ✅ Play & Simulate
- **▶️ Play Game** - Interactive real-time gameplay
- **⚡ Simulate** - Instant game results with realistic outcomes

### ✅ Multi-Round Tournaments
- Round 1 (First Round)
- Round 2 (Second Round)
- Round 3 (Sweet Sixteen)
- Round 4 (Elite Eight)
- Round 5 (Final Four)
- Round 6 (Championship)

## API Endpoints

### Create Tournament
```
POST /api/march-madness/create
{
  "name": "March Madness 2026",
  "year": 2026,
  "format": "single-elimination",
  "selectedTeams": [...],
  "divisions": ["NCAA D1", "NJCAA D1", "CCCAA"]
}
```

### Get All Tournaments
```
GET /api/march-madness
```

### Get Tournament Bracket
```
GET /api/march-madness/{tournamentId}/bracket
```

### Submit Game Result
```
POST /api/march-madness/{tournamentId}/match/{matchId}/result
{
  "winner": {...},
  "loser": {...},
  "score1": 78,
  "score2": 72
}
```

### Get All Teams by Division
```
GET /api/teams/all-divisions
GET /api/teams/all-divisions?division=NCAA D1
```

### Simulate Cross-Division Matchup
```
POST /api/matchup/simulate
{
  "team1": { "name": "...", "division": "NCAA D1" },
  "team2": { "name": "...", "division": "NJCAA D1" }
}
```

## How to Use

### 1. Create a Tournament
- Click **"March Madness"** from main menu
- Select **"Create Tournament"**
- Choose divisions (can select multiple)
- Select teams from those divisions
- Click **"Create Tournament"**

### 2. Play Matches
- View tournament bracket
- Select round (First Round → Championship)
- For each match:
  - Click **▶️ Play** for interactive gameplay
  - Click **⚡ Simulate** for instant result

### 3. Progress Through Rounds
- Winners automatically advance
- Bracket updates in real-time
- View standings at any time

## Division Strength Multipliers

When teams from different divisions play, strength multipliers apply:

| Division | Multiplier | Notes |
|----------|-----------|-------|
| NCAA D1 | 1.0 | Strongest |
| NJCAA D1 | 0.8 | Strong competitive teams |
| NCAA D2 | 0.85 | Good regional programs |
| CCCAA | 0.72 | Solid community college |
| NJCAA D2 | 0.7 | Competitive junior college |
| NCAA D3 | 0.75 | Academic-focused |
| NJCAA D3 | 0.65 | Developmental level |

## Tournament Scenarios

### Example 1: D1 vs Junior College
```
Duke (NCAA D1) vs Iowa Central (NJCAA D1)
Duke expected score: 78 (1.0 x 78)
Iowa Central expected score: 64 (0.8 x 80)
Result: Duke wins (realistic)
```

### Example 2: D3 vs D1
```
Williams (NCAA D3) vs Kansas (NCAA D1)
Williams expected score: 60 (0.75 x 80)
Kansas expected score: 85 (1.0 x 85)
Result: Kansas wins (but upsets can happen!)
```

## Tournament Statistics Tracked

- **Games Completed** - Running count of finished games
- **Current Round** - What round is being played
- **Total Teams** - Initial team count
- **Champion** - Final winner when complete

## Features Coming Soon

- [ ] Real player rosters (12 players per team)
- [ ] Player stats and individual performances
- [ ] Seeding system (1-16 seeds)
- [ ] Bracket visualization
- [ ] Tournament history
- [ ] Advanced stats dashboard
- [ ] Replay system

## Notes

- Teams are generated dynamically (1,631 total)
- Each team has conference assignment
- Strength ratings vary by division
- Realistic game simulation based on division level
- Full cross-division compatibility

---

**Total Teams Available: 1,631**  
**Possible Matchups: Unlimited**  
**Tournament Formats: Unlimited**

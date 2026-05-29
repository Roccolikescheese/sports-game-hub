const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

// In-memory tournament storage
const tournaments = new Map();

router.post('/create', (req, res) => {
  const { name, sport, type, teams } = req.body;
  const tournamentId = uuidv4();

  const tournament = {
    id: tournamentId,
    name,
    sport,
    type, // 'single-elimination' or 'double-elimination'
    teams,
    status: 'pending',
    createdAt: new Date(),
    bracket: generateBracket(teams, type),
  };

  tournaments.set(tournamentId, tournament);
  res.json(tournament);
});

router.get('/:tournamentId', (req, res) => {
  const { tournamentId } = req.params;
  const tournament = tournaments.get(tournamentId);

  if (!tournament) {
    return res.status(404).json({ error: 'Tournament not found' });
  }

  res.json(tournament);
});

router.post('/:tournamentId/match/:matchId/result', (req, res) => {
  const { tournamentId, matchId } = req.params;
  const { winner } = req.body;

  const tournament = tournaments.get(tournamentId);
  if (!tournament) {
    return res.status(404).json({ error: 'Tournament not found' });
  }

  // Update match result and bracket
  // This would involve complex bracket logic

  res.json({ success: true, tournament });
});

function generateBracket(teams, type) {
  // Generate tournament bracket structure
  return {
    type,
    rounds: Math.ceil(Math.log2(teams.length)),
    matches: [],
  };
}

module.exports = router;

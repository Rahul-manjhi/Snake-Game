const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Persistent Game State Storage on Backend
let gameState = {
    highScore: 0,
    savedScore: 0,
    savedLength: 6
};

// Get Game Data API
app.get('/api/game', (req, res) => {
    res.json(gameState);
});

// Save Game API
app.post('/api/save', (req, res) => {
    const { score, length } = req.body;
    gameState.savedScore = score;
    gameState.savedLength = length;
    if (score > gameState.highScore) {
        gameState.highScore = score;
    }
    res.json({ success: true, message: "Game Saved Successfully on Server!", gameState });
});

// Load Game API
app.get('/api/load', (req, res) => {
    res.json({
        success: true,
        score: gameState.savedScore,
        length: gameState.savedLength,
        highScore: gameState.highScore
    });
});

app.listen(PORT, () => {
    console.log(`Advanced Snake Server running at http://localhost:${PORT}`);
});
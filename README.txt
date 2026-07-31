# 🐍 Cyberpunk Fullstack HD Snake Game

A modern, cyberpunk-themed fullstack Snake Game built with **Node.js (Backend)** and **HTML5/CSS3/JavaScript (Frontend)**. It features real-time score tracking, backend game state saving/loading, smooth keyboard controls, and immersive sound effects.

---

## 📂 Project Directory Structure

Ensure your project folder structure looks like this before running the application:

SnakeGameWeb/
│
├── public/                     # Frontend (Browser Client)
│   ├── sounds/                 # Audio Assets Folder
│   │   ├── eat.mp3             # Short eat sound (~0.3s)
│   │   └── gameover.mp3        # Game over sound (~1.5s)
│   ├── index.html              # Main Game UI & Dashboard
│   ├── style.css               # Cyberpunk Neon UI Stylesheet
│   └── script.js               # Game Logic & API Integration
│
├── node_modules/               # Auto-generated Node.js Dependencies
├── package.json                # Project Dependencies & Metadata
├── package-lock.json           # Locked Dependency Versions
└── server.js                   # Node.js Express Backend Server

---

## ⚙️ Prerequisites

Make sure you have **Node.js** installed on your computer. You can check it by running this in your terminal:
node -v

---

## 🚀 How to Install and Run the Game

### 1. Open Project Terminal
Open your terminal or command prompt inside the main `SnakeGameWeb` folder.

### 2. Install Dependencies (One-Time Setup)
Run the following command to automatically install all required backend packages (Express, CORS):
npm install express cors

### 3. Add Sound Files (Important)
Make sure you place your sound files inside the `public/sounds/` directory:
* `eat.mp3` (Recommended length: 0.2s - 0.5s)
* `gameover.mp3` (Recommended length: 1.0s - 2.0s)

### 4. Start the Backend Server
Run the server using Node.js:
node server.js
You should see this message in your terminal:
> *Advanced Snake Server running at http://localhost:3000*

### 5. Play the Game
Open your web browser (Chrome, Edge, or Firefox) and go to:
👉 **`http://localhost:3000`**

---

## 🕹️ Game Features & Controls

* **Controls:** Use the **Arrow Keys** (`↑`, `↓`, `←`, `→`) on your keyboard to navigate the snake.
* **New Game:** Starts a fresh session and resets the score.
* **Save Game:** Safely transmits your current score and snake state to the backend server.
* **Load Game:** Restores your previously saved game state from the backend server.
* **Quit Game:** Safely exits/closes the active game session overlay.

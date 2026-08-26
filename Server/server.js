import express from "express";
import cors from "cors";
import { join } from "path";

import __dirname from "./__dirname.js";

import { Game } from "./game.js";
import { PlaySession } from "./play-session.js";

const app = express();

const port = process.env.PORT ? process.env.PORT : 3012;

app.use("/", express.static(join(__dirname, "public", "browser")));

app.use(cors());
app.use(express.json());

const allowedStatuses = ["Wishlist", "Gekocht", "Bezig", "Uitgespeeld"];

const allowedGenres = ["Action", "Adventure", "RPG", "Simulation", "Strategy", "Sports", "Puzzle", "Horror"];

const allowedScores = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const games = [
    new Game(1, "Hades", "Action", "Bezig", 7),
    new Game(2, "Hollow Knight", "Action", "Wishlist"),
    new Game(3, "Firewatch", "Adventure", "Uitgespeeld", 7),
    new Game(4, "Life is Strange", "Adventure", "Gekocht", 8),
    new Game(5, "Elden Ring", "RPG", "Uitgespeeld", 9),
    new Game(6, "Baldur's Gate 3", "RPG", "Bezig", 10),
    new Game(7, "Cities Skylines", "Simulation", "Gekocht"),
    new Game(8, "The Sims 4", "Simulation", "Bezig", 6),
    new Game(9, "Civilization VI", "Strategy", "Uitgespeeld", 6),
    new Game(10, "XCOM 2", "Strategy", "Gekocht", 5),
    new Game(11, "Rocket League", "Sports", "Bezig", 4),
    new Game(12, "Football Manager", "Sports", "Gekocht", 3),
    new Game(13, "Portal 2", "Puzzle", "Uitgespeeld", 9),
    new Game(14, "The Witness", "Puzzle", "Wishlist"),
    new Game(15, "Resident Evil 4", "Horror", "Uitgespeeld", 8),
    new Game(16, "SOMA", "Horror", "Bezig", 6)
];

let nextGameId = 17;

let playSessions = [
    new PlaySession(1, 1, "2026-07-01", 45),
    new PlaySession(2, 1, "2026-07-02", 75),
    new PlaySession(3, 1, "2026-07-03", 120),
    new PlaySession(4, 3, "2026-07-04", 90),
    new PlaySession(5, 4, "2026-07-05", 60),
    new PlaySession(6, 4, "2026-07-06", 80),
    new PlaySession(7, 5, "2026-07-07", 180),
    new PlaySession(8, 5, "2026-07-08", 240),
    new PlaySession(9, 5, "2026-07-09", 300),
    new PlaySession(10, 6, "2026-07-10", 200),
    new PlaySession(11, 6, "2026-07-11", 220),
    new PlaySession(12, 7, "2026-07-12", 30),
    new PlaySession(13, 7, "2026-07-13", 150),
    new PlaySession(14, 8, "2026-07-14", 50),
    new PlaySession(15, 8, "2026-07-15", 70),
    new PlaySession(16, 9, "2026-07-16", 120),
    new PlaySession(17, 9, "2026-07-17", 180),
    new PlaySession(18, 10, "2026-07-18", 90),
    new PlaySession(19, 11, "2026-07-19", 20),
    new PlaySession(20, 11, "2026-07-20", 40),
    new PlaySession(21, 12, "2026-07-21", 120),
    new PlaySession(22, 13, "2026-07-22", 110),
    new PlaySession(23, 15, "2026-07-23", 130),
    new PlaySession(24, 15, "2026-07-24", 160),
    new PlaySession(25, 16, "2026-07-25", 100)
];

let nextPlaySessionId = 26;

app.get("/api/games", function (req, res) {
    res.json(games);
});

app.get("/api/games/:id", function (req, res) {
    const id = Number(req.params.id);
    const game = games.find(g => g.id === id);

    if (game === undefined) {
        return res.status(404).json({ message: "Game niet gevonden" });
    }

    res.json(game);
});

app.post("/api/games", function (req, res) {
    const title = req.body.title;
    const genre = req.body.genre;
    const status = req.body.status;
    const score = req.body.score;

    if (title === undefined || title.trim() === "") {
        return res.status(400).json({ message: "Titel is verplicht" });
    }

    if (!allowedGenres.includes(genre)) {
        return res.status(400).json({ message: "Ongeldig genre" });
    }

    if (!allowedStatuses.includes(status)) {
        return res.status(400).json({ message: "Ongeldige status" });
    }

    if (score !== undefined && !allowedScores.includes(score)) {
        return res.status(400).json({ message: "Ongeldige score" });
    }

    const newGame = new Game(nextGameId, title, genre, status, score);

    if (status === "Wishlist") {
        newGame.score = undefined;
    }

    nextGameId++;

    games.push(newGame);

    res.status(201).json(newGame);
});

app.put("/api/games/:id", function (req, res) {
    const id = Number(req.params.id);
    const game = games.find(g => g.id === id);

    if (game === undefined) {
        return res.status(404).json({ message: "Game niet gevonden" });
    }

    const title = req.body.title;
    const genre = req.body.genre;
    const status = req.body.status;
    const score = req.body.score;

    if (title === undefined || title.trim() === "") {
        return res.status(400).json({ message: "Titel is verplicht" });
    }

    if (!allowedGenres.includes(genre)) {
        return res.status(400).json({ message: "Ongeldig genre" });
    }

    if (!allowedStatuses.includes(status)) {
        return res.status(400).json({ message: "Ongeldige status" });
    }

    if (score !== undefined && !allowedScores.includes(score)) {
        return res.status(400).json({ message: "Ongeldige score" });
    }

    game.title = title;
    game.genre = genre;
    game.status = status;

    if (status !== "Wishlist") {
        game.score = score;
    } else {
        game.score = undefined;

        // Wishlist-games mogen geen speelsessies hebben.
        playSessions = playSessions.filter(playSession => playSession.gameId !== id);
    }

    res.json(game);
});

app.delete("/api/games/:id" , function (req, res) {
    const id = Number(req.params.id);
    const game = games.find(g => g.id === id);

    if (game === undefined) {
        return res.status(404).json({ message: "Game niet gevonden" });
    }

    const index = games.indexOf(game);
    games.splice(index, 1);

    playSessions = playSessions.filter(playSession => playSession.gameId !== id);

    res.status(204).end();
});

app.get("/api/games/:id/sessions", function (req, res) {
    const gameId = Number(req.params.id);
    const game = games.find(g => g.id === gameId);

    if (game === undefined) {
        return res.status(404).json({ message: "Game niet gevonden" });
    }

    const sessionsForGame = playSessions.filter(s => s.gameId === gameId);

    res.json(sessionsForGame);
});

app.post("/api/games/:id/sessions", function (req, res) {
    const gameId = Number(req.params.id);
    const game = games.find(g => g.id === gameId);

    if (game === undefined) {
        return res.status(404).json({ message: "Game niet gevonden" });
    }

    if (game.status === "Wishlist") {
        return res.status(400).json({ message: "Voor een wishlist-game kunnen geen speelsessies toegevoegd worden" });
    }

    const playedOn = req.body.playedOn;
    const minutesPlayed = req.body.minutesPlayed;

    if (playedOn === undefined || playedOn.trim() === "") {
        return res.status(400).json({ message: "Datum is verplicht" });
    }

    if (minutesPlayed === undefined || minutesPlayed <= 0) {
        return res.status(400).json({ message: "Het aantal gespeelde minuten moet groter zijn dan 0" });
    }

    const newPlaySession = new PlaySession(nextPlaySessionId, gameId, playedOn, minutesPlayed);

    nextPlaySessionId++;

    playSessions.push(newPlaySession);

    res.status(201).json(newPlaySession);
});

app.put("/api/sessions/:id", function (req, res) {
    const id = Number(req.params.id);
    const playSession = playSessions.find(s => s.id === id);

    if (playSession === undefined) {
        return res.status(404).json({ message: "Speelsessie niet gevonden" });
    }

    const game = games.find(g => g.id === playSession.gameId);

    if (game === undefined) {
        return res.status(404).json({ message: "Game niet gevonden" });
    }

    if (game.status === "Wishlist") {
        return res.status(400).json({ message: "Speelsessies van een wishlist-game kunnen niet gewijzigd worden" });
    }

    const playedOn = req.body.playedOn;
    const minutesPlayed = req.body.minutesPlayed;

    if (playedOn === undefined || playedOn.trim() === "") {
        return res.status(400).json({ message: "Datum is verplicht" });
    }

    if (minutesPlayed === undefined || minutesPlayed <= 0) {
        return res.status(400).json({ message: "Het aantal gespeelde minuten moet groter zijn dan 0" });
    }

    playSession.playedOn = playedOn;
    playSession.minutesPlayed = minutesPlayed;

    res.json(playSession);
});

app.delete("/api/sessions/:id", function (req, res) {
    const id = Number(req.params.id);
    const playSession = playSessions.find(s => s.id === id);

    if (playSession === undefined) {
        return res.status(404).json({ message: "Speelsessie niet gevonden" });
    }

    const index = playSessions.indexOf(playSession);
    playSessions.splice(index, 1);

    res.status(204).end();
});

app.get("/api/stats/summary", function (req, res) {
    const totalGames = games.length;

    const totalMinutesPlayed = playSessions.reduce((total, playSession) => total + playSession.minutesPlayed, 0);

    const gamesWithScore = games.filter(game => game.score !== undefined);

    let averageScore = 0;

    if (gamesWithScore.length > 0) {
        const totalScore = gamesWithScore.reduce((total, game) => total + game.score, 0);

        averageScore = Math.round((totalScore / gamesWithScore.length) * 10) / 10;
    }

    let mostPlayedGameTitle;
    let mostPlayedGameMinutes = 0;

    // Totale speeltijd per game wordt vergeleken om meest gespeelde game te bepalen.
    games.forEach(game => {
        const gameMinutes = playSessions.filter(playSession => playSession.gameId === game.id).reduce((total, playSession) => total + playSession.minutesPlayed, 0);

        if (gameMinutes > mostPlayedGameMinutes) {
            mostPlayedGameTitle = game.title;
            mostPlayedGameMinutes = gameMinutes;
        }
    });

    const gamesPerStatus = {};

    allowedStatuses.forEach(status => {
        gamesPerStatus[status] = games.filter(game => game.status === status).length;
    });

    const minutesPerGenre = {};

    allowedGenres.forEach(genre => {
        minutesPerGenre[genre] = 0;
    });

    playSessions.forEach(playSession => {
        const game = games.find(game => game.id === playSession.gameId);

        if (game !== undefined) {
            minutesPerGenre[game.genre] += playSession.minutesPlayed;
        }
    });

    const gamesPerScore = {};

    for (let score = 10; score >= 1; score--) {
        gamesPerScore[score] = games.filter(game => game.score === score).length;
    }

    res.json({totalGames, totalMinutesPlayed, averageScore, mostPlayedGameTitle, mostPlayedGameMinutes, gamesPerStatus, minutesPerGenre, gamesPerScore});
});

app.listen(port, () => {
    console.log(`Node-Express server listening on port ${port}`);
});
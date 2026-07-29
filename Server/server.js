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
    new Game(1, "TestGame1", "Action", "Uitgespeeld", 9),
    new Game(2, "TestGame2", "Adventure", "Bezig", 8),
    new Game(3, "TestGame3", "RPG", "Wishlist")
];

let nextGameId = 4;

let playSessions = [
    new PlaySession(1, 1, "2026-07-19", 120),
    new PlaySession(2, 1, "2026-07-20", 90),
    new PlaySession(3, 2, "2026-07-21", 60)
];

let nextPlaySessionId = 4;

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
        return res.status(400).json({ message: "Speelsessies van een wishlist-game kunen niet gewijzigd worden" });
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
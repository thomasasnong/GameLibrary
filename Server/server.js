import express from "express";
import cors from "cors";
import { join } from "path";

import __dirname from "./__dirname.js";

import { Game } from "./game.js";

const app = express();

const port = process.env.PORT ? process.env.PORT : 3012;

app.use("/", express.static(join(__dirname, "public", "browser")));

app.use(cors());
app.use(express.json());

const games = [
    new Game(1, "TestGame1", "Action", "Uitgespeeld", 9),
    new Game(2, "TestGame2", "Adventure", "Bezig", 8),
    new Game(3, "TestGame3", "RPG", "Wishlist")
];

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

app.listen(port, () => {
    console.log(`Node-Express server listening on port ${port}`);
})
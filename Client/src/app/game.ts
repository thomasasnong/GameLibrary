import { GameGenre } from "./game-genre";
import { GameStatus } from "./game-status";

export class Game {
    id: number;
    title: string;
    genre: GameGenre;
    status: GameStatus;
    score: number | undefined;

    constructor(id: number, title: string, genre: GameGenre, status: GameStatus, score?: number | undefined) {
        this.id = id;
        this.title = title;
        this.genre = genre;
        this.status = status;
        this.score = score;
    }
}

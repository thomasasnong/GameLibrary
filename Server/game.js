export class Game {
    constructor(id, title, genre, status, score) {
        this.id = id;
        this.title = title;
        this.genre = genre;
        this.status = status;

        if (status !== "Wishlist") {
            this.score = score;
        }
    }
}
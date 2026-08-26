export class Game {
    constructor(id, title, genre, status, score) {
        this.id = id;
        this.title = title;
        this.genre = genre;
        this.status = status;

        // Wishlist-games mogen geen score hebben.
        if (status !== "Wishlist") {
            this.score = score;
        }
    }
}
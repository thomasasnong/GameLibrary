import express from "express";
import cors from "cors";
import { join } from "path";

import __dirname from "./__dirname.js";

const app = express();

const port = process.env.PORT ? process.env.PORT : 3012;

app.use("/", express.static(join(__dirname, "public", "browser")));

app.use(cors());
app.use(express.json());

app.listen(port, () => {
    console.log(`Node-Express server listening on port ${port}`);
})
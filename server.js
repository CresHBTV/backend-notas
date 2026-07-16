import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import dns from "node:dns";

import noteRouter from "./routes/noteRoutes.js";

dotenv.config();

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();

// Middleware
app.use(express.json());

// Rutas
app.use("/notes", noteRouter);

const PORT = process.env.PORT || 3000;

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("Base de datos MongoDB conectada");

        app.listen(PORT, () => {
            console.log(
                `Servidor levantado en http://localhost:${PORT}`
            );
        });
    })
    .catch((error) => {
        console.error(error);
    });
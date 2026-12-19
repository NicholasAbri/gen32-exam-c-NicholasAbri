import "dotenv/config";
import mongoose from "mongoose";
import { createApp } from "./app.js";
import Bread from "./models/Bread.js";

const app = createApp(Bread, { clientUrl: process.env.CLIENT_URL });

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        app.listen(process.env.PORT || 8000);
    })
    .catch((error) => {
        console.error("Database connection failed:", error.message);
        process.exit(1);
    });

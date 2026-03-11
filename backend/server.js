import dotenv from "dotenv";
import express from "express";
import { connectDB } from "./config/db.js";
import cookieParser from "cookie-parser";
import cors from "cors";

import authRoutes from "./routes/auth.js"
import userRoutes from "./routes/user.js";

dotenv.config();

const PORT = process.env.PORT || 5000

const app = express();

app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}))
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes)

connectDB();

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
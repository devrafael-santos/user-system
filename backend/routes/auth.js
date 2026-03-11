import express from "express";
import { login, logout, refreshToken, register } from "../controllers/authController.js"

const authRoutes = express.Router();

authRoutes.post("/register", register);
authRoutes.post("/login", login);
authRoutes.get("/refresh", refreshToken);
authRoutes.post("/logout", logout);

export default authRoutes;
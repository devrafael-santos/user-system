import express from "express";
import { deleteUser, getProfile, getUsers } from "../controllers/userController.js"
import { verifyRole, verifyToken } from "../middleware/authMiddleware.js";

const userRoutes = express.Router();

userRoutes.get("/", verifyToken, verifyRole("admin"), getUsers);
userRoutes.delete("/:id", verifyToken, verifyRole("admin"), deleteUser);
userRoutes.get("/me", verifyToken, getProfile);

export default userRoutes;
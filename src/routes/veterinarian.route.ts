import express from "express";
import { signupVeterinarian } from "../controllers/veterinarian.controller.js";

const router = express.Router();

router.post("/signup", signupVeterinarian); // public, goes to the pending list

export default router;
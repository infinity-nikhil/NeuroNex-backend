import express from "express";
import {
  getPendingUsers,
  approveUser,
  rejectUser,
  resolveReport,
  deleteReport,
} from "../controllers/admin.controller.js";
import { protectRoute, adminOnly } from "../middleware/auth.middleware.js";
import { createAd, updateAd, toggleAd, deleteAd } from "../controllers/ad.controller.js";
import {
  getPendingVeterinarians,
  approveVeterinarian,
  rejectVeterinarian,
} from "../controllers/veterinarian.controller.js";

const router = express.Router();

// every route in this file is admin only
router.use(protectRoute, adminOnly);

router.get("/users/pending", getPendingUsers);
router.post("/users/:id/approve", approveUser);
router.delete("/users/:id/reject", rejectUser);
router.get("/veterinarians/pending", getPendingVeterinarians);
router.post("/veterinarians/:id/approve", approveVeterinarian);
router.delete("/veterinarians/:id/reject", rejectVeterinarian);
router.patch("/reports/:id/resolve", resolveReport);
router.delete("/reports/:id", deleteReport);
router.post("/ads", createAd);
router.patch("/ads/:id", updateAd);
router.patch("/ads/:id/toggle", toggleAd);
router.delete("/ads/:id", deleteAd);

export default router;
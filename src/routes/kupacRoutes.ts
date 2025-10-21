import express, { Router } from "express";
import {
  getAllKupac,
  createKupac,
  deleteKupac,
  getKupacById,
  getKupacByIdWithRezervacija,
  updateKupac,
  checkPromoKod,
  // updatePromoKod,
  getKupacByEmail,
  loginKupac,
} from "../controllers/kupacController.ts";

const router: Router = express.Router();

// Protected routes
router.get("/:id", getKupacById);
router.get("/:id/rezervavije", getKupacByIdWithRezervacija);
router.post("/auth", loginKupac);
router.post("/", createKupac);
router.post("/promoKod/check", checkPromoKod);
// router.post("/promoKod/use", updatePromoKod);

// not needed
router.get("/", getAllKupac);
router.get("/email", getKupacByEmail);
router.put("/:id", updateKupac);
router.delete("/:id", deleteKupac);

export default router;

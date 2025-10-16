import express, { Router } from "express";
import {
  getAllKupac,
  createKupac,
  deleteKupac,
  getKupacById,
  getKupacByIdWithRezervacija,
  updateKupac,
  checkPromoKod,
  updatePromoKod,
} from "../controllers/kupacController.ts";

const router: Router = express.Router();

router.get("/:id", getKupacById);
router.get("/:id/rezervavije", getKupacByIdWithRezervacija);
router.post("/", createKupac);
router.put("/:id", updateKupac);
router.post("/promoKod/check", checkPromoKod);
router.post("/promoKod/use", updatePromoKod);

router.get("/", getAllKupac);
router.delete("/:id", deleteKupac);

export default router;

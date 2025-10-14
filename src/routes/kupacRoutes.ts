import express, { Router } from "express";
import {
  getAllKupac,
  createKupac,
  deleteKupac,
  getKupacById,
  getKupacByIdWithRezervacija,
  updateKupac,
} from "../controllers/kupacController.ts";

const router: Router = express.Router();

router.get("/", getAllKupac);
router.get("/:id", getKupacById);
router.get("/:id/rez", getKupacByIdWithRezervacija);
router.post("/", createKupac);
router.put("/:id", updateKupac);
router.delete("/:id", deleteKupac);

export default router;

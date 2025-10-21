import express, { Router } from "express";
import {
  getAllRezervacija,
  createRezervacija,
  deleteRezervacija,
  getRezervacijaById,
  updateRezervacija,
  getRezervacijaByKupacId,
  updateStavkaRezervacije,
  deleteAllStavkeRezervacije,
  createStavkaRezervacije,
  cancelRezervacija
} from "../controllers/rezervacijaController.ts";

const router: Router = express.Router();

// protected routes
router.post("/", createRezervacija);
router.post("/:id/stavke", createStavkaRezervacije);
router.put("/:rid/stavke/:sid", updateStavkaRezervacije);
router.delete("/r:id/stavke/:sid", deleteAllStavkeRezervacije);
router.put("/:id", updateRezervacija);
router.put("/:id/cancel", cancelRezervacija);

// not needed
router.get("/", getAllRezervacija);
router.get("/:id", getRezervacijaById);
router.get("/kupac/:id", getRezervacijaByKupacId);
router.delete("/:id", deleteRezervacija);

export default router;

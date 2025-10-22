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

// routes used
router.post("/", createRezervacija);
router.post("/:id/cancel", cancelRezervacija); // not used
router.put("/:id", updateRezervacija);


// not needed
router.get("/", getAllRezervacija);
router.get("/:id", getRezervacijaById);
router.get("/kupac/:id", getRezervacijaByKupacId);
router.post("/:id/stavke", createStavkaRezervacije);
router.put("/:rid/stavke/:sid", updateStavkaRezervacije);
router.delete("/r:id/stavke/:sid", deleteAllStavkeRezervacije);
router.delete("/:id", deleteRezervacija);

export default router;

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
} from "../controllers/rezervacijaController.ts";

const router: Router = express.Router();

// rezervacije rute : GET, POST, PUT, DELETE
router.get("/:id", getRezervacijaById);
router.post("/", createRezervacija);
router.post("/:id/stavke", createStavkaRezervacije);
router.put("/:rid/stavke/:sid", updateStavkaRezervacije);
router.delete("/r:id/stavke/:sid", deleteAllStavkeRezervacije);
router.put("/:id", updateRezervacija);

router.get("/", getAllRezervacija);
router.get("/kupac/:id", getRezervacijaByKupacId);
router.delete("/:id", deleteRezervacija);

export default router;

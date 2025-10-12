import express, { Router } from "express";
import {
  getAllRezervacija,
  createRezervacija,
  deleteRezervacija,
  getRezervacijaById,
  updateRezervacija,
} from "../controllers/rezervacijaController.ts";

const router: Router = express.Router();

// rezervacije rute : GET, POST, PUT, DELETE

router.get("/", getAllRezervacija);
router.get("/:id", getRezervacijaById);
router.post("/", createRezervacija);
router.put("/:id", updateRezervacija);
router.delete("/:id", deleteRezervacija);

export default router;

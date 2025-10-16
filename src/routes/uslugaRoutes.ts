import express, { Router } from "express";
import {
  getAllUsluga,
  createUsluga,
  deleteUsluga,
  getUslugaById,
  updateUsluga,
  getKategorija,
} from "../controllers/uslugaController.ts";

const router: Router = express.Router();

router.get("/", getAllUsluga);
router.get("/kategorije", getKategorija);

// not needed
router.get("/:id", getUslugaById);
router.post("/", createUsluga);
router.put("/:id", updateUsluga);
router.delete("/:id", deleteUsluga);

export default router;

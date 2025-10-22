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

// not needed
router.get("/:id", getUslugaById);
router.get("/kategorije", getKategorija);
router.post("/", createUsluga);
router.put("/:id", updateUsluga);
router.delete("/:id", deleteUsluga);

export default router;

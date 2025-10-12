import express, { Router } from "express";
import {
  getAllKupac,
  createKupac,
  deleteKupac,
  getKupacById,
  updateKupac,
} from "../controllers/kupacController.ts";

const router: Router = express.Router();

router.get("/", getAllKupac);
router.get("/:id", getKupacById);
router.post("/", createKupac);
router.put("/:id", updateKupac);
router.delete("/:id", deleteKupac);

export default router;

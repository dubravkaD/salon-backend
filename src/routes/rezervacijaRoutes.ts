import express, { Router } from "express";
import { getAllRezervacija } from "../controllers/rezervacijaController.ts";

const router: Router = express.Router();

// rezervacije rute : GET, POST, PUT, DELETE

router.get("/", getAllRezervacija);
// router.get("/:id");
// router.post("/");
// router.put("/:id");
// router.delete("/:id");

export default router;

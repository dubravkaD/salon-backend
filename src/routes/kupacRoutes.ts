import express, { Router } from "express";
import { getAllKupac } from "../controllers/kupacController.ts";

const router: Router = express.Router();

router.get("/", getAllKupac);
// router.get("/:id");
// router.post("/");
// router.put("/:id");
// router.delete("/:id");

export default router;

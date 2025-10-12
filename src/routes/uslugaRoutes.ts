import express, { Router } from "express";
import { getAllUsluga } from "../controllers/uslugaController.ts";

const router: Router = express.Router();

router.get("/", getAllUsluga);
// router.get("/:id");
// router.post("/");
// router.put("/:id");
// router.delete("/:id");

export default router;

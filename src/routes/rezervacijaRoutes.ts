import express, { Router } from "express";

const router: Router = express.Router();

// rezervacije rute : GET, POST, PUT, DELETE

router.get("/", async (req, res) => {
  return res.status(200).json("rezervacija");
});

router.get("/:id", async (req, res) => {
  return res.status(200).json("rezervacija");
});

router.post("/", async (req, res) => {
  return res.status(200).json("rezervacija");
});

router.put("/:id", async (req, res) => {
  return res.status(200).json("rezervacija");
});

router.delete("/:id", async (req, res) => {
  return res.status(200).json("rezervacija");
});

export default router;

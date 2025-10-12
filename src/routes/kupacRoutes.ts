import express, { Router } from "express";

const router: Router = express.Router();

router.get("/", async (req, res) => {
  return res.status(200).json("kupac");
});

export default router;
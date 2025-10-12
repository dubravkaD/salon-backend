import express from "express";
import cors from "cors";
import rezervacijaRoutes from "./routes/rezervacijaRoutes.ts";

const app = express();

// app.use(cors());
app.use(express.json());

app.use("/api/rezervacije", rezervacijaRoutes);

export default app;

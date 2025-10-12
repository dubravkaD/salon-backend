import express from "express";
import cors from "cors";
import rezervacijaRoutes from "./routes/rezervacijaRoutes.ts";
import kupacRoutes from "./routes/kupacRoutes.ts";
import uslugaRoutes from "./routes/uslugaRoutes.ts";

const app = express();

// app.use(cors());
app.use(express.json());

// API Rute
app.use("/api/rezervacije", rezervacijaRoutes);
app.use("/api/kupac", kupacRoutes);
app.use("/api/usluga", uslugaRoutes);

export default app;

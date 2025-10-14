import type { Request, Response } from "express";
import { getAllRezervacija as getAll } from "../services/rezervacijaService.ts";

export async function getAllRezervacija(request: Request, response: Response) {
  const rez = await getAll();
  response.status(200).json({ message: "rezervacija", data: rez });
}

export async function getRezervacijaById(
  request: Request,
  response: Response
) {}

export async function getRezervacijaByKupacId(
  request: Request,
  response: Response
) {}

export async function createRezervacija(request: Request, response: Response) {}

export async function updateRezervacija(request: Request, response: Response) {}

export async function deleteRezervacija(request: Request, response: Response) {}

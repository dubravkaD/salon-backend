import type { Request, Response } from "express";
import { getAllKupac as getAll } from "../services/kupacService.ts";

export async function getAllKupac(request: Request, response: Response) {
  const kupci = await getAll();
  response.status(200).json({ message: "kupac", data: kupci });
}

export async function getKupacById(request: Request, response: Response) {}

export async function createKupac(request: Request, response: Response) {}

export async function updateKupac(request: Request, response: Response) {}

export async function deleteKupac(request: Request, response: Response) {}

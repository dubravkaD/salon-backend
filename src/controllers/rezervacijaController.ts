import type { Request, Response } from "express";

export async function getAllRezervacija(request: Request, response: Response) {
  response.status(200).json({ message: "rezervacija" });
}

export async function getRezervacijaById(
  request: Request,
  response: Response
) {}

export async function createRezervacija(request: Request, response: Response) {}

export async function updateRezervacija(request: Request, response: Response) {}

export async function deleteRezervacija(request: Request, response: Response) {}

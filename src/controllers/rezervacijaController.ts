import type { Request, Response } from "express";

export async function getAllRezervacija(request: Request, response: Response) {

  response.status(200).json({ message: "rezervacija" });
}
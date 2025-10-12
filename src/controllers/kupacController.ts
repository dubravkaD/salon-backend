import type { Request, Response } from "express";

export async function getAllKupac(request: Request, response: Response) {
  response.status(200).json({ message: "kupac" });
}

export async function getKupacById(request: Request, response: Response) {}

export async function createKupac(request: Request, response: Response) {}

export async function updateKupac(request: Request, response: Response) {}

export async function deleteKupac(request: Request, response: Response) {}

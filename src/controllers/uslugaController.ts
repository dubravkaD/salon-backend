import type { Request, Response } from "express";

export async function getAllUsluga(request: Request, response: Response) {
  response.status(200).json({ message: "usluga" });
}

export async function getUslugaById(request: Request, response: Response) {}

export async function createUsluga(request: Request, response: Response) {}

export async function updateUsluga(request: Request, response: Response) {}

export async function deleteUsluga(request: Request, response: Response) {}

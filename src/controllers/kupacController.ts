import type { Request, Response } from "express";

export async function getAllKupac(request: Request, response: Response) {

  response.status(200).json({ message: "kupac" });
}

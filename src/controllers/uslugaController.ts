import type { Request, Response } from "express";

export async function getAllUsluga(request: Request, response: Response) {

  response.status(200).json({ message: "usluga" });
}

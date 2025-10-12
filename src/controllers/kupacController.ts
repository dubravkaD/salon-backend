import type { Request, Response } from "express";
import {
  getAllKupac as getAll,
  createKupac as create,
  deleteKupac as deleteK,
  getKupacById as getById,
  updateKupac as update,
} from "../services/kupacService.ts";

export async function getAllKupac(request: Request, response: Response) {
  const kupci = await getAll();
  response.status(200).json({ message: "kupac", data: kupci });
}

export async function getKupacById(request: Request, response: Response) {
  try {
    const id: string | undefined = request.params.id;
    if (!id) {
      throw new Error("Invalid params");
    }
    const kupacId: number = parseInt(id, 10);
    const kupac = await getById(kupacId);
    if (!kupac) {
      return response
        .status(404)
        .json({ message: `kupac by id:${kupacId} not found` });
    }
    return response.status(200).json({ message: "kupac", data: kupac });
  } catch (error) {
    console.log(error);
    return response.status(400).json({ message: error });
  }
}

export async function createKupac(request: Request, response: Response) {
  try {
  } catch (error) {
    console.log(error);
    return response.status(400).json({ message: error });
  }
}

export async function updateKupac(request: Request, response: Response) {
  try {
  } catch (error) {
    console.log(error);
    return response.status(400).json({ message: error });
  }
}

export async function deleteKupac(request: Request, response: Response) {
  try {
    const id: string | undefined = request.params.id;
        if (!id) {
          throw new Error("Invalid params");
        }
        const kupacId: number = parseInt(id, 10);
        const kupac = await deleteK(kupacId);
        return response
          .status(200)
          .json({ message: "kupac deleted", data: kupac });
  } catch (error) {
    console.log(error);
    return response.status(400).json({ message: error });
  }
}

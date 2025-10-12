import type { Request, Response } from "express";
import {
  getAllUsluga as getAll,
  createUsluga as create,
  deleteUsluga as deleteU,
  getUslugaById as getById,
  updateUsluga as update,
} from "../services/uslugaService.ts";

export async function getAllUsluga(request: Request, response: Response) {
  const usluga = await getAll();

  return response.status(200).json({ message: "usluga", data: usluga });
}

export async function getUslugaById(request: Request, response: Response) {
  try {
    const id: string | undefined = request.params.id;
    if (!id) {
      throw new Error("Invalid params");
    }
    const uslugaId: number = parseInt(id, 10);
    const usluga = await getById(uslugaId);
    if (!usluga) {
      return response
        .status(404)
        .json({ message: `Usluga by id:${uslugaId} not found` });
    }
    return response.status(200).json({ message: "usluga", data: usluga });
  } catch (error) {
    console.log(error);
    return response.status(400).json({ message: error });
  }
}

export async function createUsluga(request: Request, response: Response) {
  try {
    const { naziv, cena, trajanje, vremeOd, vremeDo } = request.body;
    const usluga = await create({
      naziv,
      cena,
      trajanje,
      vremeOd,
      vremeDo,
    });

    return response
      .status(201)
      .json({ message: "usluga created", data: usluga });
  } catch (error) {
    console.log(error);
    return response.status(400).json({ message: error });
  }
}

export async function updateUsluga(request: Request, response: Response) {
  try {
    const id: string | undefined = request.params.id;
    if (!id) {
      throw new Error("Invalid params");
    }
    const uslugaId: number = parseInt(id, 10);

    const { naziv, cena, trajanje, vremeOd, vremeDo } = request.body;

    const usluga = await update(uslugaId, {
      naziv,
      cena,
      trajanje,
      vremeOd,
      vremeDo,
    });

    return response
      .status(200)
      .json({ message: "usluga updated", data: usluga });
  } catch (error) {
    console.log(error);
    return response.status(400).json({ message: error });
  }
}

export async function deleteUsluga(request: Request, response: Response) {
  try {
    const id: string | undefined = request.params.id;
    if (!id) {
      throw new Error("Invalid params");
    }
    const uslugaId: number = parseInt(id, 10);
    const usluga = await deleteU(uslugaId);
    return response
      .status(200)
      .json({ message: "usluga deleted", data: usluga });
  } catch (error) {
    console.log(error);
    return response.status(400).json({ message: error });
  }
}

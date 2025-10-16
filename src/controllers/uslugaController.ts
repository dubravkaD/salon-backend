import type { Request, Response } from "express";
import {
  getAllUsluga as getAll,
  createUsluga as create,
  deleteUsluga as deleteU,
  getUslugaById as getById,
  updateUsluga as update,
} from "../services/uslugaService.ts";
import { $Enums, Prisma, type Usluga } from "@prisma/client";
import {
  testRegex,
  timeValidation,
  type Validation,
} from "../validators/validation.ts";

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

    const rez: Validation = timeValidation(vremeOd, vremeDo);

    if (!rez.isValid) throw new Error(rez.error);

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

    if (vremeOd) {
      const result = testRegex(vremeOd);
      if (!result.isValid) throw new Error(result.error);
    }

    if (vremeDo) {
      const result = testRegex(vremeDo);
      if (!result.isValid) throw new Error(result.error);
    }

    if (vremeOd && vremeDo) {
      const result = timeValidation(vremeOd, vremeDo);
      if (!result.isValid) throw new Error(result.error);
    }

    const usluga: Usluga = await update(uslugaId, {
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

export async function getKategorija(request: Request, response: Response) {
  try {
    const kategorija: string[] = Object.values($Enums.Kategorija);
    return response
      .status(200)
      .json({ message: "kategorije usluga", data: kategorija });
  } catch (error) {
    console.log(error);
    return response.status(400).json({ message: error });
  }
}

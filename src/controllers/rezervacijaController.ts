import type { Request, Response } from "express";
import {
  getAllRezervacija as getAll,
  createRezervacija as create,
  deleteAllRezervacija as deleteAll,
  deleteRezervacija as deleteR,
  getRezervacijaById as getById,
  getRezervacijaByKupacId as getByIdKupac,
  updateRezervacija as update,
} from "../services/rezervacijaService.ts";
import type { Rezervacija } from "@prisma/client";

export async function getAllRezervacija(request: Request, response: Response) {
  const rezervacije: Rezervacija[] = await getAll();
  response.status(200).json({ message: "rezervacija", data: rezervacije });
}

export async function getRezervacijaById(request: Request, response: Response) {
  try {
    const id: string | undefined = request.params.id;
    if (!id) {
      throw new Error("Invalid params");
    }
    const rezervacijaId: number = parseInt(id, 10);
    const rezervacija = await getByIdKupac(rezervacijaId);
    if (!rezervacija) {
      return response
        .status(404)
        .json({ message: `rezervacija by id:${rezervacijaId} not found` });
    }
    return response
      .status(200)
      .json({ message: "rezervacija", data: rezervacija });
  } catch (error) {
    console.log(error);
    return response.status(400).json({ message: error });
  }
}

export async function getRezervacijaByKupacId(
  request: Request,
  response: Response
) {
  try {
    const id: string | undefined = request.params.id;
    if (!id) {
      throw new Error("Invalid params");
    }
    const kupacId: number = parseInt(id, 10);
    const rezervacija = await getByIdKupac(kupacId);
    if (!rezervacija) {
      return response
        .status(404)
        .json({ message: `rezervacija by kupacId:${kupacId} not found` });
    }
    return response
      .status(200)
      .json({ message: "rezervacija", data: rezervacija });
  } catch (error) {
    console.log(error);
    return response.status(400).json({ message: error });
  }
}

export async function createRezervacija(request: Request, response: Response) {
  try {
    const {} = request.body;
  } catch (error) {
    console.log(error);
    return response.status(400).json({ message: error });
  }
}

export async function createStavkaRezervacije(
  request: Request,
  response: Response
) {
  try {
    const id: string | undefined = request.params.id;
    if (!id) {
      throw new Error("Invalid params");
    }
    const rezervacijaId: number = parseInt(id, 10);
    const {} = request.body;
  } catch (error) {
    console.log(error);
    return response.status(400).json({ message: error });
  }
}

export async function updateRezervacija(request: Request, response: Response) {
  try {
    const id: string | undefined = request.params.id;
    if (!id) {
      throw new Error("Invalid params");
    }
    const rezervacijaId: number = parseInt(id, 10);
    const {} = request.body;
  } catch (error) {
    console.log(error);
    return response.status(400).json({ message: error });
  }
}

export async function updateStavkaRezervacije(
  request: Request,
  response: Response
) {
  try {
    const {} = request.body;
  } catch (error) {
    console.log(error);
    return response.status(400).json({ message: error });
  }
}

export async function deleteRezervacija(request: Request, response: Response) {
  try {
    const id: string | undefined = request.params.id;
    if (!id) {
      throw new Error("Invalid params");
    }
    const rezervacijaId: number = parseInt(id, 10);
    const rezervacija: Rezervacija = await deleteR(rezervacijaId);
    return response
      .status(200)
      .json({ message: "rezervacija deleted", data: rezervacija });
  } catch (error) {
    console.log(error);
    return response.status(400).json({ message: error });
  }
}

export async function deleteStavkaRezervacije(
  request: Request,
  response: Response
) {
  try {
    const id: string | undefined = request.params.id;
    if (!id) {
      throw new Error("Invalid params");
    }
    const rezervacijaId: number = parseInt(id, 10);
  } catch (error) {
    console.log(error);
    return response.status(400).json({ message: error });
  }
}

export async function deleteAllRezervacija(
  request: Request,
  response: Response
) {
  try {
    const rezervacija = await deleteAll()
    return response
      .status(200)
      .json({ message: "rezervacija deleted", data: rezervacija });
  } catch (error) {
    console.log(error);
    return response.status(400).json({ message: error });
  }
}

export async function deleteAllStavkeRezervacije(
  request: Request,
  response: Response
) {
  try {
    return response
      .status(200)
      .json({ message: "rezervacija deleted", data: "" });
  } catch (error) {
    console.log(error);
    return response.status(400).json({ message: error });
  }
}

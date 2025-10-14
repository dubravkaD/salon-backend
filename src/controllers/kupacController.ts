import type { Request, Response } from "express";
import {
  getAllKupac as getAll,
  createKupac as create,
  deleteKupac as deleteK,
  getKupacById as getById,
  getKupacByIdWithRezervacija as getByIdRezervacija,
  updateKupac as update,
} from "../services/kupacService.ts";
import {
  emailSchema,
  kupacSchema,
  updateKupacSchema,
} from "../validators/kupacSchema.ts";
import type { Kupac, Prisma } from "@prisma/client";
import { generatePromoKod, verifyPromoKod } from "../middleware/promoKod.ts";
import { generateToken } from "../middleware/token.ts";

export async function getAllKupac(request: Request, response: Response) {
  const kupci = await getAll();
  response.status(200).json({ message: "kupac", data: kupci });
}

export async function getKupacByIdWithRezervacija(
  request: Request,
  response: Response
) {
  try {
    const id: string | undefined = request.params.id;
    if (!id) {
      throw new Error("Invalid params");
    }
    const kupacId: number = parseInt(id, 10);
    const kupac = await getByIdRezervacija(kupacId);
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

export async function getKupacById(request: Request, response: Response) {
  try {
    const id: string | undefined = request.params.id;
    if (!id) {
      throw new Error("Invalid params");
    }
    const kupacId: number = parseInt(id, 10);
    const kupac: Kupac | null = await getById(kupacId);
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
    const {
      ime,
      prezime,
      email,
      emailPotvrda,
      kompanija,
      adresa1,
      adresa2,
      postanskiBroj,
      mesto,
      drzava,
    } = request.body;

    const emailMatch: { email: string; emailPotvrda: string } =
      emailSchema.parse({ email, emailPotvrda });

    const kupacMatch: {
      ime: string;
      prezime: string;
      email: string;
      adresa1: string;
      postanskiBroj: number;
      mesto: string;
      drzava: string;
      kompanija?: string | undefined;
      adresa2?: string | undefined;
    } = kupacSchema.parse({
      ime,
      prezime,
      email,
      kompanija,
      adresa1,
      adresa2,
      postanskiBroj,
      mesto,
      drzava,
    });
    const kupac: Kupac = await create({
      ime,
      prezime,
      email,
      kompanija,
      adresa1,
      adresa2,
      postanskiBroj,
      mesto,
      drzava,
    });

    const promoKod: string = generatePromoKod(kupac.email);

    const token: string = generateToken(kupac.email, kupac.id);

    const kupacUpdate: Kupac = await update(kupac.id, { promoKod, token });

    return response.status(201).json({
      message: "kupac created",
      token: kupacUpdate.token,
      promoKod: kupacUpdate.promoKod,
    });
  } catch (error) {
    console.log(error);
    return response.status(400).json({ message: error });
  }
}

export async function updateKupac(request: Request, response: Response) {
  try {
    const id: string | undefined = request.params.id;
    if (!id) {
      throw new Error("Invalid params");
    }
    const kupacId: number = parseInt(id, 10);

    const parsed: {
      ime?: string | undefined;
      prezime?: string | undefined;
      kompanija?: string | undefined;
      adresa1?: string | undefined;
      adresa2?: string | undefined;
      postanskiBroj?: number | undefined;
      mesto?: string | undefined;
      drzava?: string | undefined;
      upotrebljen?: boolean | undefined;
      iskoriscenaMasaza?: boolean | undefined;
    } = updateKupacSchema.parse(request.body);

    const data = removeUndefined(parsed) as Partial<Prisma.KupacUpdateInput>;

    const kupac: Kupac = await update(kupacId, data);
    return response.json({ message: "kupac update", data: kupac });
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
    return response.status(200).json({ message: "kupac deleted", data: kupac });
  } catch (error) {
    console.log(error);
    return response.status(400).json({ message: error });
  }
}

function removeUndefined<T extends object>(object: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(object).filter(([_, v]) => v !== undefined)
  ) as Partial<T>;
}

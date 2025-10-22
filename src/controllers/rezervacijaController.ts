import type { Request, Response } from "express";
import {
  getAllRezervacija as getAll,
  createRezervacija as create,
  deleteAllRezervacija as deleteAll,
  deleteRezervacija as deleteR,
  getRezervacijaById as getById,
  getRezervacijaByKupacId as getByIdKupac,
  updateRezervacija as update,
  createStavkaRezervacije as createStavka,
  deleteAllStavkeRezervacije as deleteAllStavka,
  deleteStavkaRezervacije as deleteStavka,
  getAllStavkaRezervacije as getAllStavka,
  getStavkaRezervacije as getStavka,
  updateStavkaRezervacije as updateStavka,
  deleteMany,
  createMany,
} from "../services/rezervacijaService.ts";
import {
  $Enums,
  type Prisma,
  type Rezervacija,
  type StavkaRezervacije,
} from "@prisma/client";
import {
  rezervacijaSchema,
  stavkaSchema,
  updateRezervacijaSchema,
  updateStavkaSchema,
  newStavkaSchema
} from "../validators/rezervacijaSchema.ts";
import { getKupacById, updateKupac } from "../services/kupacService.ts";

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
    const { kupacId, ukupno, promoKod, earlyBird, stavkaRezervacije } =
      request.body;

    const rezervacijaParsed: {
      ukupno: number;
      kupacId: number;
      status?: string | undefined;
      promoKod?: boolean | undefined;
      earlyBird?: boolean | undefined;
    } = rezervacijaSchema.parse({ kupacId, ukupno, promoKod, earlyBird });

    stavkaRezervacije.forEach((element: any) => {
      const stavkaParesed: {
        uslugaId: number;
        termin: string;
        statusObrade?: string | undefined;
      } = newStavkaSchema.parse(element);
    });

    const data: Prisma.RezervacijaCreateInput = {
      ukupno: rezervacijaParsed.ukupno,
      kupac: { connect: { id: rezervacijaParsed.kupacId } },
      promoKod:
        rezervacijaParsed.promoKod !== undefined
          ? rezervacijaParsed.promoKod
          : false,
      earlyBird:
        rezervacijaParsed.earlyBird !== undefined
          ? rezervacijaParsed.earlyBird
          : false,
      stavkaRezervacije: {
        create: stavkaRezervacije.map((stavka:any) => ({
          termin: new Date(stavka.termin),
          uslugaId: stavka.uslugaId,
        })),
      },
    };

    const rezervacija: Rezervacija = await create(data);
    return response
      .status(201)
      .json({ message: "rezervacija created", data: rezervacija });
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

    const stavkaParesed: {
      uslugaId: number;
      rezervacijaId: number;
      termin: string;
      statusObrade?: string | undefined;
    } = stavkaSchema.parse(request.body);

    if (stavkaParesed.rezervacijaId !== rezervacijaId) {
      throw new Error("RezervacijaIds do not match");
    }

    const data: Prisma.StavkaRezervacijeCreateInput = {
      rezervacija: { connect: { id: stavkaParesed.rezervacijaId } },
      usluga: { connect: { id: stavkaParesed.uslugaId } },
      termin: stavkaParesed.termin,
    };

    const stavka: StavkaRezervacije = await createStavka(data);
    return response
      .status(201)
      .json({ message: "stavka crated", data: stavka });
  } catch (error) {
    console.log(error);
    return response.status(400).json({ message: error });
  }
}

export async function updateRezervacija(request: Request, response: Response) {
  try {
    const id: string | undefined = request.params.id;
    if (!id) {
      throw new Error().message="Invalid params";
    }
    const rezervacijaId: number = parseInt(id, 10);

    const rez = await getById(rezervacijaId);

    if (!rez) throw new Error().message=`Rezervacija by id:${rezervacijaId} not found`;

    if (!request.body) {
      return response.status(400).json({ message: "Request body is missing" });
    }
    const { ukupno, status, promoKod, earlyBird, stavkaRezervacije } =
      request.body;

    const rezervacijaParsed = updateRezervacijaSchema.parse({
      ukupno,
      status,
      promoKod,
      earlyBird,
    });

    stavkaRezervacije.forEach((element: any) => {
      const stavkaParesed = updateStavkaSchema.parse(element);
    });

    const data = removeUndefined(
      rezervacijaParsed
    ) as Partial<Prisma.RezervacijaUpdateInput>;

    const rezervacija: Rezervacija = await update(rezervacijaId, data);

    if(stavkaRezervacije.length > 0) {
      await deleteMany(rezervacija.id);

      await createMany(rezervacijaId, stavkaRezervacije);
    }

    return response.json({ message: "rezervacija update", data: rezervacija });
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
    const rid: string | undefined = request.params.rid;
    const sid: string | undefined = request.params.sid;
    if (!rid || !sid) {
      throw new Error("Invalid params");
    }
    const rezervacijaId: number = parseInt(rid, 10);
    const stavkaRezervacijeId: number = parseInt(sid, 10);

    const rezervacija = await getById(rezervacijaId);

    if (!rezervacija)
      throw new Error(`Rezervacija by id:${rezervacijaId} not found`);

    const stavka = await getStavka(stavkaRezervacijeId);

    if (!stavka)
      throw new Error(`Stavka by id:${stavkaRezervacijeId} not found`);

    const stavkaParesed: {
      uslugaId?: number | undefined;
      rezervacijaId?: number | undefined;
      statusObrade?: string | undefined;
      termin?: string | undefined;
    } = updateStavkaSchema.parse(request.body);

    if (
      stavkaParesed.rezervacijaId !== undefined &&
      stavkaParesed.rezervacijaId !== rezervacijaId
    ) {
      throw new Error("RezervacijaIds do not match");
    }

    const data = removeUndefined(
      stavkaParesed
    ) as Partial<Prisma.StavkaRezervacijeUpdateInput>;

    const stavkaRezervacije: StavkaRezervacije = await updateStavka(
      stavkaRezervacijeId,
      data
    );

    return response.json({ message: "stavka update", data: stavkaRezervacije });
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
    const rid: string | undefined = request.params.rid;
    const sid: string | undefined = request.params.sid;
    if (!rid || !sid) {
      throw new Error("Invalid params");
    }
    const rezervacijaId: number = parseInt(rid, 10);
    const stavkaRezervacijeId: number = parseInt(sid, 10);

    const rezervacija = await getById(rezervacijaId);

    if (!rezervacija)
      throw new Error(`Rezervacija by id:${rezervacijaId} not found`);

    const stavka: StavkaRezervacije = await deleteStavka(stavkaRezervacijeId);

    return response
      .status(200)
      .json({ message: "rezervacija deleted", data: stavka });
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
    const rezervacija: Prisma.BatchPayload = await deleteAll();
    return response
      .status(200)
      .json({ message: "rezervacije deleted", data: rezervacija });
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
    const stavke: Prisma.BatchPayload = await deleteAllStavka();
    return response
      .status(200)
      .json({ message: "stavke rezervacije deleted", data: stavke });
  } catch (error) {
    console.log(error);
    return response.status(400).json({ message: error });
  }
}

export async function cancelRezervacija(request: Request, response: Response) {
  try {
    const id: string = request.params.id as string;
    const rezervacijaId: number = parseInt(id, 10);
    const rezervacija = await getById(rezervacijaId);
    const updatedRezervacija: Rezervacija = await update(rezervacijaId, {
      status: "OTKAZANO",
    });
    const kupacData = await getKupacById(updatedRezervacija.kupacId);
    if (!kupacData)
      return response
        .status(500)
        .json({ message: "Error canceling rezervacija" });
    const upadatedKupac = await updateKupac(kupacData.id, {
      token: null,
      promoKod: null,
    });
    return response.status(200).json({
      message: "rezervacija cancel",
      data: { rezervacija: updateRezervacija, kupac: upadatedKupac },
    });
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

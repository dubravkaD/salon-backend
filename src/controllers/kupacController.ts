import type { Request, Response } from "express";
import {
  getAllKupac as getAll,
  createKupac as create,
  deleteKupac as deleteK,
  getKupacById as getById,
  getKupacByIdWithRezervacija as getByIdRezervacija,
  updateKupac as update,
  getKupacByEmail as getByEmail,
  findPromoKod,
} from "../services/kupacService.ts";
import {
  emailSchema,
  kupacEmailSchema,
  kupacSchema,
  loginKupacSchema,
  updateKupacSchema,
} from "../validators/kupacSchema.ts";
import type { Kupac, Prisma } from "@prisma/client";
// import { verifyPromoKod } from "../middleware/promoKod.ts";
import {
  generateToken,
  verifyToken,
  type JwtPayload,
} from "../middleware/token.ts";

export async function getAllKupac(request: Request, response: Response) {
  const kupci = await getAll();
  response.status(200).json({ message: "kupac", data: kupci });
}
// protected
export async function getKupacByIdWithRezervacija(
  request: Request,
  response: Response
) {
  try {
    const id: string | undefined = request.params.id;
    if (!id) {
      throw (new Error().message = "Invalid params");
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
// protected
export async function getKupacById(request: Request, response: Response) {
  try {
    const id: string | undefined = request.params.id;
    if (!id) {
      throw (new Error().message = "Invalid params");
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
// protected
export async function getKupacByEmail(request: Request, response: Response) {
  try {
    const email: string = request.body.email as string;
    const emailParsed = kupacEmailSchema.parse(email);
    const kupac: Kupac | null = await getByEmail(emailParsed.email);
    if (!kupac)
      throw (new Error().message = `Kupac by email ${emailParsed.email} not found`);
    return response
      .status(200)
      .json({ message: "kupac by email", data: kupac });
  } catch (error) {
    console.log(error);
    return response.status(400).json({ message: "error", error: error });
  }
}
// needed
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

    const promoKod: string = generatePromoKod(kupac.id);

    const token: string = generateToken(kupac.email, kupac.id);

    const kupacUpdate: Kupac = await update(kupac.id, { promoKod, token });

    return response.status(201).json({
      message: "kupac created",
      data: {
        id: kupacUpdate.id,
        token: kupacUpdate.token,
        promoKod: kupacUpdate.promoKod,
      },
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
      throw (new Error().message = "Invalid params");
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
      throw (new Error().message = "Invalid params");
    }
    const kupacId: number = parseInt(id, 10);
    const kupac = await deleteK(kupacId);
    return response.status(200).json({ message: "kupac deleted", data: kupac });
  } catch (error) {
    console.log(error);
    return response.status(400).json({ message: error });
  }
}
// needed
export async function checkPromoKod(request: Request, response: Response) {
  try {
    const promoKod: string = request.body.promoKod as string;
    // const result: {
    //   email: string;
    // } | null = verifyPromoKod(promoKod);
    // if (!result) {
    //   throw (new Error().message = "Invalid promoKod");
    // }
    // const kupac: Kupac | null = await getByEmail(result.email);
    // if (!kupac) throw (new Error().message = "PromoKod not found");
    // if (kupac.upotrebljen) throw (new Error().message = "PromoKod is used");
    const kupac: Kupac | null = await findPromoKod(promoKod);
    if (!kupac)
      return response.status(404).json({ message: "promo-kod not found" });

    if (kupac.upotrebljen === true)
      return response.status(403).json({ message: "promo-kod used" });

    const updated = await update(kupac.id, { upotrebljen: true });

    return response
      .json({ message: "promoKod check", data: updated })
      .status(200);
  } catch (error) {
    console.log(error);
    return response.status(400).json({ message: "error", error: error });
  }
}
// needed
// export async function updatePromoKod(request: Request, response: Response) {
//   try {
//     const promoKod: string = request.body.promoKod as string;
//     const result: {
//       email: string;
//     } | null = verifyPromoKod(promoKod);
//     if (!result) {
//       throw (new Error().message = "Invalid promoKod");
//     }
//     const kupac: Kupac | null = await getByEmail(result.email);
//     if (!kupac) throw (new Error().message = "PromoKod not found");
//     if (kupac.upotrebljen) throw (new Error().message = "PromoKod is used");
//     const kupacUpdate: Kupac = await update(kupac.id, { upotrebljen: true });
//     return response
//       .json({ message: "promoKod use", data: kupacUpdate })
//       .status(200);
//   } catch (error) {
//     console.log(error);
//     return response.status(400).json({ message: error });
//   }
// }
// needed
export async function loginKupac(request: Request, response: Response) {
  try {
    const { email, token } = request.body;

    // const authHeader: string | undefined = request.headers.authorization;

    // if (!authHeader || !authHeader.startsWith("Bearer ")) {
    //    return response.status(401).json({ message: "Unauthorized, no token" });
    // }

    // const token = authHeader.split(" ")[1] as string;

    const kupacParsed = loginKupacSchema.parse({ email, token });

    const kupac: Kupac | null = await getByEmail(email);

    if (!kupac)
      throw (new Error().message = `Kupac by email ${email} not found`);

    if (kupac.token !== token) throw new Error(`Token does not match`);

    const decoded: JwtPayload | null = verifyToken(token);

    if (!decoded)
      return response.status(403).json({ message: "Invalid token" });

    if (kupac.id !== decoded.kupacId)
      throw (new Error().message = `Token and email not valid`);

    return response
      .status(200)
      .json({ message: "email, token valid", data: kupac });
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

function generatePromoKod(kupacId: number): string {
  return `PROMO${kupacId}`;
}

function verifyPromoKod(promoKod: string) {}

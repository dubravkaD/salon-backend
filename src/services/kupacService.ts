import type {
  Kupac,
  Prisma,
  Usluga,
  StavkaRezervacije,
  Rezervacija,
} from "@prisma/client";
import prisma from "../config/prisma.ts";

export async function getAllKupac(): Promise<Kupac[]> {
  return await prisma.kupac.findMany();
}

export async function getKupacByIdWithRezervacija(kupacId: number): Promise<
  | ({
      rezervacija: ({
        stavkaRezervacije: ({
          usluga: Usluga;
        } & StavkaRezervacije)[];
      } & Rezervacija)[];
    } & Kupac)
  | null
> {
  return await prisma.kupac.findUnique({
    where: { id: kupacId },
    include: {
      rezervacija: {
        include: { stavkaRezervacije: { include: { usluga: true } } },
      },
    },
  });
}

export async function getKupacById(kupacId: number): Promise<Kupac | null> {
  return await prisma.kupac.findUnique({
    where: { id: kupacId },
  });
}

export async function createKupac(
  data: Prisma.KupacCreateInput
): Promise<Kupac> {
  return await prisma.kupac.create({
    data: data,
  });
}

export async function updateKupac(
  kupacId: number,
  data: Partial<Prisma.KupacUpdateInput>
): Promise<Kupac> {
  if (Object.keys(data).length === 0) {
    throw new Error("No data for update");
  }
  return await prisma.kupac.update({
    where: {
      id: kupacId,
    },
    data: data,
  });
}

export async function deleteKupac(kupacId: number) {
  return await prisma.kupac.delete({
    where: { id: kupacId },
  });
}

export async function deleteAll(): Promise<void> {
  await prisma.kupac.deleteMany({});
}

export async function isKupacValid(kupacId: number): Promise<Boolean> {
  try {
    const kupac = await prisma.kupac.findUnique({ where: { id: kupacId } });
    return kupac ? true : false;
  } catch (error) {
    console.log(error);
    return false;
  }
}

export async function getKupacByEmail(email: string): Promise<Kupac | null> {
  return await prisma.kupac.findUnique({ where: { email: email } });
}

export async function findPromoKod(promoKod:string):Promise<Kupac|null> {
  return await prisma.kupac.findFirst({where: {promoKod:promoKod}});
}
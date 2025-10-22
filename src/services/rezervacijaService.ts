import type {
  Prisma,
  Rezervacija,
  StavkaRezervacije,
  Usluga,
} from "@prisma/client";
import prisma from "../config/prisma.ts";

/*     R E Z E R V A C I J A     */

export async function getAllRezervacija(): Promise<Rezervacija[]> {
  return await prisma.rezervacija.findMany({});
}

export async function getRezervacijaById(rezervacijaId: number) {
  return await prisma.rezervacija.findUnique({
    where: { id: rezervacijaId },
    include: { stavkaRezervacije: { include: { usluga: true } } },
  });
}

export async function getRezervacijaByKupacId(kupacId: number) {
  return await prisma.rezervacija.findMany({
    where: { kupacId },
    include: { stavkaRezervacije: { include: { usluga: true } } },
  });
}

export async function createRezervacija(data: Prisma.RezervacijaCreateInput) {
  return await prisma.rezervacija.create({
    data: data,
    include: { stavkaRezervacije: true },
  });
}

export async function updateRezervacija(
  rezervacijaId: number,
  data: Partial<Prisma.RezervacijaUpdateInput>
): Promise<Rezervacija> {
  if (Object.keys(data).length === 0) {
    throw new Error("No data for update");
  }
  return await prisma.rezervacija.update({
    where: { id: rezervacijaId },
    data: data,
  });
}

export async function deleteRezervacija(
  rezervacijaId: number
): Promise<Rezervacija> {
  return await prisma.rezervacija.delete({ where: { id: rezervacijaId } });
}

export async function deleteAllRezervacija(): Promise<Prisma.BatchPayload> {
  return await prisma.rezervacija.deleteMany({});
}

/*    S T A V K A   R E Z E R V A C I J E     */

export async function getAllStavkaRezervacije(): Promise<
  (StavkaRezervacije & { usluga: Usluga })[]
> {
  return await prisma.stavkaRezervacije.findMany({ include: { usluga: true } });
}

export async function getStavkaRezervacije(
  stavkaRezervacijeId: number
): Promise<(StavkaRezervacije & { usluga: Usluga }) | null> {
  return await prisma.stavkaRezervacije.findUnique({
    where: { id: stavkaRezervacijeId },
    include: { usluga: true },
  });
}

export async function createStavkaRezervacije(
  data: Prisma.StavkaRezervacijeCreateInput
): Promise<StavkaRezervacije> {
  return await prisma.stavkaRezervacije.create({ data: data });
}

export async function updateStavkaRezervacije(
  stavkaRezervacijeId: number,
  data: Partial<Prisma.StavkaRezervacijeUpdateInput>
): Promise<StavkaRezervacije> {
  if (Object.keys(data).length === 0) {
    throw new Error("No data for update");
  }
  return await prisma.stavkaRezervacije.update({
    where: { id: stavkaRezervacijeId },
    data: data,
  });
}

export async function deleteStavkaRezervacije(
  stavkaRezervacijeId: number
): Promise<StavkaRezervacije> {
  return await prisma.stavkaRezervacije.delete({
    where: { id: stavkaRezervacijeId },
  });
}

export async function deleteMany(rezervacijaId: number) {
  return await prisma.stavkaRezervacije.deleteMany({
    where: { rezervacijaId: rezervacijaId },
  });
}

export async function createMany(
  rezervacijaId: number,
  stavke: StavkaRezervacije[]
): Promise<Prisma.BatchPayload> {
  return await prisma.stavkaRezervacije.createMany({
    data: stavke.map((s: any) => ({
      rezervacijaId: rezervacijaId,
      uslugaId: s.uslugaId,
      termin: new Date(s.termin),
    })),
  });
}

export async function deleteAllStavkeRezervacije(): Promise<Prisma.BatchPayload> {
  return await prisma.stavkaRezervacije.deleteMany({});
}

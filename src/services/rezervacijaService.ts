import type { Prisma, Rezervacija } from "@prisma/client";
import prisma from "../config/prisma.ts";

export async function getAllRezervacija():Promise<Rezervacija[]> {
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

export async function createRezervacija(data: Prisma.RezervacijaCreateInput) {}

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

export async function deleteAllRezervacija() {
  return await prisma.rezervacija.deleteMany({});
}

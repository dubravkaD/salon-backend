import type { Usluga } from "@prisma/client";
import prisma from "../config/prisma.ts";

export async function getAllUsluga(): Promise<Usluga[]> {
  const usluge: Usluga[] = await prisma.usluga.findMany();
  return usluge;
}

export async function getUslugaById(uslugaId: number): Promise<Usluga | null> {
  const usluga: Usluga | null = await prisma.usluga.findUnique({
    where: { id: uslugaId },
  });
  return usluga;
}

export async function createUsluga() {}

export async function updateUsluga(uslugaId: number) {}

export async function deleteUsluga(uslugaId: number): Promise<Usluga> {
  const usluga: Usluga = await prisma.usluga.delete({
    where: { id: uslugaId },
  });
  return usluga;
}

export async function deleteAll() {
  await prisma.usluga.deleteMany({});
}

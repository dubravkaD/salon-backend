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

export async function updateUsluga(uslugaId: Number) {}

export async function deleteUsluga(uslugaId: Number) {}

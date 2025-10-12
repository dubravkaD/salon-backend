import type { Prisma, Usluga } from "@prisma/client";
import prisma from "../config/prisma.ts";

export async function getAllUsluga(): Promise<Usluga[]> {
  return await prisma.usluga.findMany();
}

export async function getUslugaById(uslugaId: number): Promise<Usluga | null> {
  return await prisma.usluga.findUnique({
    where: { id: uslugaId },
  });
}

export async function createUsluga(data: Prisma.UslugaCreateInput) {
  return await prisma.usluga.create({
    data: data,
  });
}

export async function updateUsluga(
  uslugaId: number,
  data: Partial<Prisma.UslugaUpdateInput>
): Promise<Usluga> {
  if (Object.keys(data).length === 0) {
    throw new Error("No data for update");
  }
  return await prisma.usluga.update({
    where: {
      id: uslugaId,
    },
    data: data,
  });
}

export async function deleteUsluga(uslugaId: number): Promise<Usluga> {
  return await prisma.usluga.delete({
    where: { id: uslugaId },
  });
}

export async function deleteAll(): Promise<void> {
  await prisma.usluga.deleteMany({});
}

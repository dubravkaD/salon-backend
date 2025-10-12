import prisma from "../config/prisma.ts";

export async function getAllUsluga() {
  const usluge = await prisma.usluga.findMany();
  return usluge;
}

export async function getUslugaById(uslugaId: Number) {}

export async function createUsluga() {}

export async function updateUsluga(uslugaId: Number) {}

export async function deleteUsluga(uslugaId: Number) {}

import prisma from "../config/prisma.ts";

export async function getAllKupac() {
  const kupci = await prisma.kupac.findMany();
  return kupci;
}

export async function getKupacById(kupacId: Number) {}

export async function createKupac() {}

export async function updateKupac(kupacId: Number) {}

export async function deleteKupac(kupacId: Number) {}

import prisma from "../config/prisma.ts";

export async function getAllRezervacija() {
  const rezervacije = await prisma.rezervacija.findMany();
  return rezervacije;
}

export async function getRezervacijaById(rezervacijaId: Number) {}

export async function createRezervacija() {}

export async function updateRezervacija(rezervacijaId: Number) {}

export async function deleteRezervacija(rezervacijaId: Number) {}

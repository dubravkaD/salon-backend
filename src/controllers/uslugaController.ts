import type { Request, Response } from "express";
import {
  getAllUsluga as getAll,
  createUsluga as create,
  deleteUsluga as deleteU,
  getUslugaById as getById,
  updateUsluga as update,
} from "../services/uslugaService.ts";

export async function getAllUsluga(request: Request, response: Response) {
  const usluga = await getAll();

  response.status(200).json({ message: "usluga", data: usluga });
}

export async function getUslugaById(request: Request, response: Response) {}

export async function createUsluga(request: Request, response: Response) {}

export async function updateUsluga(request: Request, response: Response) {}

export async function deleteUsluga(request: Request, response: Response) {}

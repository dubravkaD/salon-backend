import { $Enums } from "@prisma/client";
import { z } from "zod";

export const rezervacijaSchema = z.object({
  ukupno: z.number().min(0, { error: "Ukupno must be positive number" }),
  status: z
    .enum(Object.values($Enums.Status) as [string, ...string[]], {
      error: "Status must be string from 'ZAKAZANO','ZAVRSENO','OTKAZANO'",
    })
    .optional(),
  promoKod: z.boolean({ error: "PromoKod must be boolean" }).optional(),
  earlyBird: z.boolean({ error: "EarlyBird must be boolean" }).optional(),
  kupacId: z
    .number()
    .int()
    .min(1, { error: "KupacId must be integer starting from 1" }),
});

export const stavkaSchema = z.object({
  uslugaId: z
    .number()
    .int()
    .min(1, { error: "UslugaId must be integer starting from 1" }),
  rezervacijaId: z
    .number()
    .int()
    .min(1, { error: "RezervacijaId must be integer starting from 1" }),
  statusObrade: z
    .enum(Object.values($Enums.Status) as [string, ...string[]], {
      error: "Status must be string from 'NEPROMENJENO','IZMENA','BRISANJE'",
    })
    .optional(),
  termin: z.iso.datetime({ error: "Termin is not in valid format" }),
});

export const newStavkaSchema = z.object({
  uslugaId: z
    .number()
    .int()
    .min(1, { error: "UslugaId must be integer starting from 1" }),
  statusObrade: z
    .enum(Object.values($Enums.Status) as [string, ...string[]], {
      error: "Status must be string from 'NEPROMENJENO','IZMENA','BRISANJE'",
    })
    .optional(),
  termin: z.iso.datetime({ error: "Termin is not in valid format" }),
});

export const uslugaSchema = z.object({
  naziv: z.string().min(2, { error: "Naziv is required, min length is 2" }),
  kategorija: z
    .enum(Object.values($Enums.Kategorija) as [string, ...string[]], {
      error:
        "Status must be string from 'Friziranje','Tretmani_lica_i_nega_kože','Nokti','Šminkanje','Spa_i_masaža'",
    })
    .optional(),
  cena: z.number().min(0, { error: "Cena must be positive number" }),
  trajanje: z
    .number()
    .int()
    .min(0, { error: "Trajanje must be positive integer" }),
  vremeOd: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, {
    error: "Invalid format vremeOd, must be HH:mm (00:00-23:59)",
  }),
  vremeDo: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, {
    error: "Invalid format vremeDo, must be HH:mm (00:00-23:59)",
  }),
});

export const updateUslugaSchema = uslugaSchema.partial();
export const updateStavkaSchema = stavkaSchema.partial();
export const updateRezervacijaSchema = rezervacijaSchema.partial();

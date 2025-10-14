import { $Enums } from "@prisma/client";
import { z } from "zod";

export const rezervacijaSchema = z.object({
  ukupno: z.number().min(0, { error: "Ukupno must be positive number" }),
  status: z
    .enum(Object.values($Enums.Status) as [string, ...string[]])
    .optional(),
  promoKod: z.boolean().optional(),
  earlyBird: z.boolean().optional(),
  kupacId: z
    .number()
    .int()
    .min(1, { error: "KupacId must be integer starting from 1" }),
});

import { z } from "zod";

export const kupacSchema = z.object({
  ime: z.string().min(2, { error: "Ime is required, min length is 2" }),
  prezime: z.string().min(2, { error: "Prezime is required, min length is 2" }),
  email: z.email({ error: "Email adress must be valid" }),
  kompanija: z.string().optional(),
  adresa1: z.string().min(2, { error: "Adresa is required, min length is 2" }),
  adresa2: z.string().optional(),
  postanskiBroj: z
    .number()
    .int()
    .min(10000, {
      error: "PostanskiBroj must be 5 digits and between 10000 and 99999",
    })
    .max(99999, {
      error: "PostanskiBroj must be 5 digits and between 10000 and 99999",
    }),
  mesto: z.string().min(2, { error: "Mesto is required, min length is 2" }),
  drzava: z.string().min(2, { error: "Drzava is required, min length is 2" }),
});

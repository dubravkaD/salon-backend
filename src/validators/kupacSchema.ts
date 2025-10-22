import { email, z } from "zod";

export const kupacSchema = z.object({
  ime: z.string().min(2, { error: "Ime is required, min length is 2" }),
  prezime: z.string().min(2, { error: "Prezime is required, min length is 2" }),
  email: z.email({ error: "Email must be valid" }),
  kompanija: z
    .string()
    // .min(2, { error: "Kompanija must be string, min length is 2" })
    .optional(),
  adresa1: z.string().min(2, { error: "Adresa1 is required, min length is 2" }),
  adresa2: z
    .string()
    // .min(2, { error: "Adresa2 must be min length is 2" })
    .optional(),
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
  upotrebljen: z.boolean({ error: "Upotrebljen must be boolean" }).optional(),
  iskoriscenaMasaza: z
    .boolean({ error: "IskoriscenaMasaza must be boolean" })
    .optional(),
});

export const emailSchema = z
  .object({
    email: z.email({ error: "Email must be valid" }),
    emailPotvrda: z.email({ error: "EmailPotvrda must be valid email" }),
  })
  .refine((data) => data.email === data.emailPotvrda, {
    path: ["emailPotvrda"],
    error: "Email and emailPotvrda must match",
  });

export const updateKupacSchema = kupacSchema.omit({ email: true }).partial();

export const kupacEmailSchema = z.object({
  email: z.email({ error: "Email must be valid" }),
});

export const loginKupacSchema = z.object({
  email: z.email({ error: "Email must be valid" }),
  token: z.string({ error: "Token must be string" }),
});

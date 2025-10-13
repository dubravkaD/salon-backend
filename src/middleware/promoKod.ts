import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const SECRET = process.env.PROMO_KOD_SECRET || "secret";

export function generatePromoKod(email: string): string {
  const paylod = { email };
  const token = jwt.sign(paylod, SECRET, { expiresIn: "30d" });
  return token;
}

export function verifyPromoKod(token: string): { email: string } | null {
  try {
    return jwt.verify(token, SECRET) as { email: string };
  } catch (error) {
    return null;
  }
}

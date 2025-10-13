import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const SECRET = process.env.JWT_SECRET || "secret";

export function generateToken(email: string, kupacId: number): string {
  const paylod = { kupacId, email };
  const token = jwt.sign(paylod, SECRET, { expiresIn: "1h" });
  return token;
}

export function verifyToken(
  token: string
): { kupacId: number; email: string } | null {
  try {
    return jwt.verify(token, SECRET) as { kupacId: number; email: string };
  } catch (error) {
    return null;
  }
}

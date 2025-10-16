import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const SECRET = process.env.JWT_SECRET || "secret";

export type JwtPayload = {
  kupacId: number;
  email: string;
};

export function generateToken(email: string, kupacId: number): string {
  const paylod = { kupacId, email };
  const token = jwt.sign(paylod, SECRET, { expiresIn: "1h" });
  return token;
}

export function verifyToken(token: string): JwtPayload | null {
  try {
    return jwt.verify(token, SECRET) as JwtPayload;
  } catch (error) {
    return null;
  }
}

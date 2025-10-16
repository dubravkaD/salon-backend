import type { Request, Response, NextFunction } from "express";
import { verifyToken, type JwtPayload } from "./token.ts";

export const authJWT = (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  try {
    const authHeader: string | undefined = request.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return response.status(401).json({ message: "Unauthorized, no token" });
    }
    const token = authHeader.split(" ")[1] as string;
    const decoded: JwtPayload | null = verifyToken(token);
    if (!decoded) {
      return response
        .status(403)
        .json({ message: "Forbidden, token invalid or expired" });
    }
    next();
  } catch (error) {
    console.log(error);
    return response.status(400).json({ message: error });
  }
};

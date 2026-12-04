import jwt from "jsonwebtoken";
import { Response } from "express";

export const generateToken = (userId: string, res: Response) => {
  const { JWT_SECRET, NODE_ENV } = process.env;
  if (!JWT_SECRET) throw new Error("JWT_SECRET is not set");

  const token = jwt.sign({ userId }, JWT_SECRET, { expiresIn: "7d" });

  res.cookie("jwt", token, {
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true, // JS in the browser can't read it
    sameSite: "strict",
    secure: NODE_ENV === "production",
  });

  return token;
};
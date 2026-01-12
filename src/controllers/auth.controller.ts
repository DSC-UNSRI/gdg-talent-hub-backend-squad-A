import { Request, Response } from "express";
import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";
import { z } from "zod";
import { generateToken } from "../services/auth.service";
import { successResponse, errorResponse } from "../utils/response";
import logger from "../utils/logger";

const prisma = new PrismaClient();

/**
 * Schema Validasi menggunakan Zod (Best Practice)
 * Ini memastikan aplikasi tidak crash jika input user salah.
 */
const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6, "Password minimal 6 karakter"),
  name: z.string().min(3, "Nama minimal 3 karakter"),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, "Password wajib diisi"),
});

//register
export const register = async (req: Request, res: Response) => {
  try {
    const validatedData = registerSchema.safeParse(req.body);
    if (!validatedData.success) {
      return errorResponse(
        res,
        "Validation Error",
        400,
        validatedData.error.format()
      );
    }

    const { email, password, name } = validatedData.data;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return errorResponse(res, "Email sudah terdaftar", 400);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        email,
        name,
        password: hashedPassword,
      },
    });

    const { password: _, ...userWithoutPassword } = user;

    logger.info(`User baru terdaftar: ${email}`);
    return successResponse(
      res,
      userWithoutPassword,
      "User registered successfully",
      201
    );
  } catch (error: any) {
    logger.error("Registration Error:", error.message);
    return errorResponse(res, "Gagal melakukan registrasi", 500);
  }
};

//login
export const login = async (req: Request, res: Response) => {
  try {
    const validatedData = loginSchema.safeParse(req.body);
    if (!validatedData.success) {
      return errorResponse(
        res,
        "Validation Error",
        400,
        validatedData.error.format()
      );
    }

    const { email, password } = validatedData.data;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return errorResponse(res, "User atau password salah", 401);
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return errorResponse(res, "User atau password salah", 401);
    }

    const token = generateToken({ id: user.id, role: user.role });

    logger.info(`User login berhasil: ${email}`);
    return successResponse(res, { token }, "Login successful");
  } catch (error: any) {
    logger.error("Login Error:", error.message);
    return errorResponse(res, "Gagal melakukan login", 500);
  }
};

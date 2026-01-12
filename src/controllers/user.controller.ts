import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { successResponse, errorResponse } from "../utils/response";
import logger from "../utils/logger";

const prisma = new PrismaClient();

/**
 * @route   GET /api/v1/users/me
 * @desc    Ambil profil user yang sedang login (Private)
 */
export const getMe = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;

    // Jika karena suatu alasan req.user kosong (fail-safe)
    if (!userId) {
      return errorResponse(res, "Unauthorized: Token missing", 401);
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
      },
    });

    if (!user) {
      return errorResponse(res, "User not found", 404);
    }

    // Default status successResponse adalah 200
    return successResponse(res, user, "User profile fetched successfully");
  } catch (error: any) {
    logger.error("GetMe Error:", error.message);
    return errorResponse(res, "Internal Server Error", 500);
  }
};

/**
 * @route   GET /api/v1/users/
 * @desc    Ambil semua user (Public)
 */
export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
      },
    });

    // Jika data kosong, tetap 200 tapi array kosong (Standar REST)
    return successResponse(res, users, "All users fetched successfully");
  } catch (error: any) {
    logger.error("GetAllUsers Error:", error.message);
    return errorResponse(res, "Failed to fetch users", 500);
  }
};

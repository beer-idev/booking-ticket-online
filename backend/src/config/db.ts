import { PrismaClient } from "@prisma/client";
import dotenv from "dotenv";

dotenv.config();

// Default SQLite file
const DATABASE_URL = process.env.DATABASE_URL || "file:./dev.db";

// Allow overriding env for prisma at runtime if not set
if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = DATABASE_URL;
}

export const prisma = new PrismaClient();



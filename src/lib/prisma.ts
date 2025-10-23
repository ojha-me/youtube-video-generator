import { PrismaClient } from '@prisma/client';

// This prevents Prisma Client from being initialized too many times in development
// due to Next.js's hot reloading.
const globalForPrisma = global as unknown as { prisma: PrismaClient | undefined };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ['query'], // Optional: logs database queries to the console
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

// Setup the Prisma 7 Postgres Adapter
const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL!
});

// Cache the Prisma instance in development to prevent connection pooling errors during hot-reloads
const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
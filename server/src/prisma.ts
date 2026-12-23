import fs from 'fs';
import path from 'path';
import { PrismaClient } from '@prisma/client';

if (process.env.VERCEL) {
  const tmpDb = '/tmp/dev.db';
  if (!fs.existsSync(tmpDb)) {
    const candidates = [
      path.join(process.cwd(), 'prisma', 'dev.db'),
      path.join(process.cwd(), 'server', 'prisma', 'dev.db'),
      path.join(__dirname, '..', 'prisma', 'dev.db'),
    ];
    const sourceDb = candidates.find((p) => fs.existsSync(p));
    if (sourceDb) {
      fs.copyFileSync(sourceDb, tmpDb);
    }
  }
  if (!process.env.DATABASE_URL || process.env.DATABASE_URL.startsWith('file:./')) {
    process.env.DATABASE_URL = `file:${tmpDb}`;
  }
}

export const prisma = new PrismaClient();

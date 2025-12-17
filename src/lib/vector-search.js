import { prisma } from "./prisma";

export async function searchSimilar(embedding) {
  return prisma.$queryRaw`
    SELECT content
    FROM "Message"
    ORDER BY embedding <-> ${embedding}::vector
    LIMIT 3;
  `;
}

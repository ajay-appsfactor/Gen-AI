// import { PrismaClient } from "@prisma/client";

// const prisma = new PrismaClient();

// export default prisma;

// import { PrismaClient } from "../generated/prisma/client";

// const prisma = new PrismaClient();

// export default prisma;

import "dotenv/config";
import { PrismaPostgresAdapter } from "@prisma/adapter-ppg";
import { PrismaClient } from "../generated/prisma/client";

const connectionString = `${process.env.DATABASE_URL}`;
const adapter = new PrismaPostgresAdapter({ connectionString });
const prismaClientSingleton = () => {
  return new PrismaClient({ adapter });
};

const globalForPrisma = global;
const prisma = globalForPrisma.prisma || prismaClientSingleton();
export default prisma;
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

// import 'dotenv/config'
// import { PrismaPg } from '@prisma/adapter-pg'
// import { PrismaClient } from "@prisma/client";

// const connectionString = `${process.env.DATABASE_URL}`
// const adapter = new PrismaPg({ connectionString })
// const prisma = new PrismaClient({adapter});

// export default prisma;

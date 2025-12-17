import { defineConfig, env } from "prisma/config";
import "dotenv/config";

export default defineConfig({
  schema: "prisma/schema.prisma",

  migrate: {
     path: 'prisma/migrations',
  },

  datasource: {
    provider: "postgresql",
    url: env("DATABASE_URL"),
  },
});

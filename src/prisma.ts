import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "./generated/prisma/client";

// const adapter = new PrismaMariaDb({
//   host: process.env.DATABASE_HOST,
//   port: Number(process.env.DATABASE_PORT),
//   user: process.env.DATABASE_USER,
//   password: process.env.DATABASE_PASSWORD,
//   database: process.env.DATABASE_NAME,
//   connectionLimit: 5,
// });
const adapter = new PrismaMariaDb({
  host: "localhost",
  port: 3399,
  user: "root",
  password: "rootpassword",
  database: "play_chess",
  connectionLimit: 5,
});
const prisma = new PrismaClient({ adapter });

export { prisma };

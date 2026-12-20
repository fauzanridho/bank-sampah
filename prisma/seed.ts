import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";

const connectionString =
  process.env.DATABASE_URL_UNPOOLED ||
  process.env.DIRECT_URL ||
  process.env.DATABASE_URL;
const requiresSsl =
  !!connectionString &&
  !connectionString.includes("localhost") &&
  !connectionString.includes("127.0.0.1");

const adapter = new PrismaPg({
  connectionString,
  ...(requiresSsl ? { ssl: { rejectUnauthorized: false } } : {}),
});

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding database...");

  // Create waste prices first
  const wastePricesData = [
    { wasteType: "Plastik", pricePerKg: 2000 },
    { wasteType: "Kertas", pricePerKg: 1500 },
    { wasteType: "Kardus", pricePerKg: 1800 },
    { wasteType: "Logam", pricePerKg: 5000 },
    { wasteType: "Besi", pricePerKg: 4000 },
    { wasteType: "Aluminium", pricePerKg: 8000 },
    { wasteType: "Kaca", pricePerKg: 1000 },
    { wasteType: "Botol Plastik", pricePerKg: 2500 },
    { wasteType: "Botol Kaca", pricePerKg: 500 },
    { wasteType: "Elektronik", pricePerKg: 10000 },
  ];

  for (const wp of wastePricesData) {
    await prisma.wastePrice.upsert({
      where: { wasteType: wp.wasteType },
      update: { pricePerKg: wp.pricePerKg },
      create: wp,
    });
  }
  console.log("✅ Waste prices created");

  // Create Admin user
  const adminPassword = await bcrypt.hash("kknump2026", 12);
  const admin = await prisma.user.upsert({
    where: { email: "kkn058penggarutan@gmail.com" },
    update: {},
    create: {
      name: "Administrator",
      email: "kkn058penggarutan@gmail.com",
      password: adminPassword,
      role: "ADMIN",
      phone: "081326580343",
      address: "Desa Penggarutan, Bumiayu, Brebes",
    },
  });
  console.log("✅ Admin created:", admin.email);

}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

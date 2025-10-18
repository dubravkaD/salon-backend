import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.stavkaRezervacije.deleteMany();
  await prisma.rezervacija.deleteMany();
  await prisma.kupac.deleteMany();
  await prisma.usluga.deleteMany();
  console.log("All data deleted successfully.");
}

main()
  .catch((e) => {
    console.error("Error clearing data:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

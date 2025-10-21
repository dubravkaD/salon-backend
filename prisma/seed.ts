import pkg from "@prisma/client";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
const { PrismaClient, Kategorija, Status, StatusObrade, Usluga } = pkg;

dotenv.config();

const SECRET = process.env.JWT_SECRET || "secret";

const prisma = new PrismaClient();

async function main() {
  console.log("Starting seeding...");

  const kategorijeData: {
    kategorija: Kategorija;
    usluge: { naziv: string; cena: number; trajanje: number }[];
  }[] = [
    {
      kategorija: Kategorija.Friziranje,
      usluge: [
        { naziv: "Šišanje", cena: 1200, trajanje: 30 },
        { naziv: "Feniranje", cena: 1500, trajanje: 45 },
      ],
    },
    {
      kategorija: Kategorija.Tretmani_lica_i_nega_kože,
      usluge: [
        { naziv: "Dubinsko čišćenje lica", cena: 2500, trajanje: 60 },
        { naziv: "Anti-aging tretman", cena: 3200, trajanje: 75 },
      ],
    },
    {
      kategorija: Kategorija.Nokti,
      usluge: [
        { naziv: "Manikir", cena: 1000, trajanje: 30 },
        { naziv: "Gel lak", cena: 1800, trajanje: 45 },
      ],
    },
    {
      kategorija: Kategorija.Šminkanje,
      usluge: [
        { naziv: "Dnevna šminka", cena: 2000, trajanje: 40 },
        { naziv: "Svečana šminka", cena: 3500, trajanje: 60 },
      ],
    },
    {
      kategorija: Kategorija.Spa_i_masaža,
      usluge: [
        { naziv: "Relax masaža", cena: 3500, trajanje: 60 },
        { naziv: "Antistres masaža", cena: 4200, trajanje: 75 },
      ],
    },
  ];

  const usluge = [];

  // Usluge
  for (const kategorija of kategorijeData) {
    for (const usluga of kategorija.usluge) {
      const created: Usluga = await prisma.usluga.create({
        data: {
          naziv: usluga.naziv,
          kategorija: kategorija.kategorija,
          cena: usluga.cena,
          trajanje: usluga.trajanje,
          vremeOd: "09:00",
          vremeDo: "17:00",
        },
      });

      usluge.push(created);
    }
  }

  const imena = [
    "Marko",
    "Jelena",
    "Nikola",
    "Ana",
    "Miloš",
    "Ivana",
    "Luka",
    "Milica",
  ];
  const prezimena = [
    "Petrovic",
    "Jovanovic",
    "Markovic",
    "Nikolic",
    "Stojanovic",
    "Pavlovic",
    "Ilic",
    "Simic",
  ];

  const gradovi = [
    { mesto: "Beograd", postanskiBroj: 11000 },
    { mesto: "Novi Sad", postanskiBroj: 21000 },
    { mesto: "Niš", postanskiBroj: 18000 },
    { mesto: "Kragujevac", postanskiBroj: 34000 },
    { mesto: "Subotica", postanskiBroj: 24000 },
  ];

  const ulice = [
    "Bulevar kralja Aleksandra",
    "Cara Dušana",
    "Nemanjina",
    "Kneza Miloša",
    "Zmaj Jovina",
    "Njegoševa",
  ];

  // Kupac + Rezervacija + StavkeRezervacije
  for (let i: number = 0; i < 5; i++) {
    const ime = randomItem(imena);
    const prezime = randomItem(prezimena);
    const grad = randomItem(gradovi);
    const adresa1 = `${randomItem(ulice)} ${i+1}`;
    const email = `${ime.toLowerCase()}.${prezime.toLowerCase()}@example.com`;

    const kupac = await prisma.kupac.create({
      data: {
        ime,
        prezime,
        email,
        adresa1,
        postanskiBroj: grad.postanskiBroj,
        mesto: grad.mesto,
        drzava: "Srbija",
        // promoKod: generatePromoKod(email),
      },
    });

    await prisma.kupac.update({
      where: { id: kupac.id },
      data: {
        token: generateToken(email, kupac.id),
        promoKod: generatePromoKod(kupac.id),
      },
    });

    const rezervacija = await prisma.rezervacija.create({
      data: {
        kupacId: kupac.id,
        ukupno: 0,
        status: Status.ZAKAZANO,
      },
    });

    // const brojStavki = Math.floor(Math.random() * 2) + 1;
    const brojStavki = 1;
    let ukupno = 0;

    for (let j = 0; j < brojStavki; j++) {
      const usluga = usluge[Math.floor(Math.random() * usluge.length)];
      ukupno += Number(usluga.cena);

      await prisma.stavkaRezervacije.create({
        data: {
          termin: getRandomTermin(15),
          statusObrade: StatusObrade.NEPROMENJENO,
          uslugaId: usluga.id,
          rezervacijaId: rezervacija.id,
        },
      });
    }

    await prisma.rezervacija.update({
      where: { id: rezervacija.id },
      data: { ukupno },
    });
  }
  console.log("Done");
}

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomFutureDate(daysAhead: number = 30): Date {
  const now = new Date();
  const futureTime =
    now.getTime() + Math.floor(Math.random() * daysAhead * 24 * 60 * 60 * 1000);
  return new Date(futureTime);
}

function getRandomTermin(daysAhead = 30, hourStart = 9, hourEnd = 17): Date {
  const now = new Date();
  const futureDate = new Date(now);
  futureDate.setDate(now.getDate() + Math.floor(Math.random() * daysAhead));
  const hour = Math.floor(Math.random() * (hourEnd - hourStart)) + hourStart;
  const minute = Math.random() < 0.5 ? 0 : 30;
  futureDate.setHours(hour, minute, 0, 0);
  return futureDate;
}

// function generatePromoKod(email: string): string {
//   const paylod = { email };
//   const token = jwt.sign(paylod, SECRET, { expiresIn: "30d" });
//   return token;
// }

function generatePromoKod(kupacId: number): string {
  return `PROMO${kupacId}`;
}

function generateToken(email: string, kupacId: number): string {
  const paylod = { kupacId, email };
  const token = jwt.sign(paylod, SECRET, { expiresIn: "5d" });
  return token;
}

main()
  .catch((e) => {
    console.error("Seeding failed: ", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

import { PrismaClient, Category } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.product.deleteMany();

  const products = [
    { name: "Lattafa Khamrah", category: Category.UNISEX, price: 699.0, size: "100ml", imageUrl: "/images/perfumes/khamrah.jpg" },
    { name: "Armaf Club de Nuit Intense Man", category: Category.HOMME, price: 550.0, size: "100ml", imageUrl: "/images/perfumes/club-de-nuit.jpg" },
    { name: "Khadlaj Cream Velvet", category: Category.FEMME, price: 450.0, size: "100ml", imageUrl: "/images/perfumes/cream-velvet.jpg" },
    { name: "Lattafa Yara Candy", category: Category.FEMME, price: 500.0, size: "100ml", imageUrl: "/images/perfumes/yara-candy.jpg" },
    { name: "TOOMFORD", category: Category.HOMME, price: 400.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "ARCANA", category: Category.FEMME, price: 600.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "ROSE SEDUCTION", category: Category.FEMME, price: 500.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "TEMPETE JACQUES YVES", category: Category.UNISEX, price: 400.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "MOUJ ICEAGE", category: Category.FEMME, price: 500.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "PENDORA PINK", category: Category.FEMME, price: 600.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "ECLAT", category: Category.FEMME, price: 500.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "PURE KONG", category: Category.HOMME, price: 600.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "DIANA KONG", category: Category.FEMME, price: 500.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "KONG", category: Category.HOMME, price: 500.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "ARABIAN ROSE", category: Category.FEMME, price: 400.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "FRENCH PORTRAIT", category: Category.HOMME, price: 400.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "CATCH", category: Category.UNISEX, price: 350.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "NOIR BREEZE", category: Category.FEMME, price: 400.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "OUD 24HR", category: Category.HOMME, price: 600.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "ML EMPR", category: Category.HOMME, price: 500.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "TOOL BOX", category: Category.HOMME, price: 600.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "AVENTOS", category: Category.HOMME, price: 400.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "WHITE OUD", category: Category.HOMME, price: 350.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "LADY PRESIDENTE", category: Category.FEMME, price: 500.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "MOUSUF PINK", category: Category.FEMME, price: 400.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "MOUSUF", category: Category.HOMME, price: 400.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "CHARUTO T.V", category: Category.HOMME, price: 500.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "YARA LATTAFA (100ml)", category: Category.FEMME, price: 500.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "OPHYLIA LEGEND", category: Category.FEMME, price: 350.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "OUD AL LAYL", category: Category.HOMME, price: 600.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "ASAD LATTAFA", category: Category.HOMME, price: 500.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "OPHYLIA VANILLE", category: Category.FEMME, price: 400.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "DREAM CATCHER", category: Category.HOMME, price: 350.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "BERRIES WKND", category: Category.FEMME, price: 400.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "BARAKKAT ROUGE 540 R", category: Category.FEMME, price: 350.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "BARAKKAT ROUGE 540 V", category: Category.UNISEX, price: 350.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "BARAKKAT AQUA STEL", category: Category.UNISEX, price: 350.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "RAMZ LATTAFA", category: Category.HOMME, price: 500.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "MILLION", category: Category.UNISEX, price: 500.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "AMETHYST LATTAFA", category: Category.UNISEX, price: 600.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "LA VIDA ES BELLA", category: Category.FEMME, price: 350.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "CHARUTO M.T", category: Category.HOMME, price: 400.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "LEGEND", category: Category.HOMME, price: 350.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "LEGEND INTENSE", category: Category.HOMME, price: 350.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "NIGHT OUD", category: Category.HOMME, price: 350.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "GREEN SAPPHIRE", category: Category.UNISEX, price: 350.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "PENDORA BLUE WAVE", category: Category.UNISEX, price: 400.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "INTENSE OUD", category: Category.HOMME, price: 350.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "MIDNIGHT OUD", category: Category.UNISEX, price: 500.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "BROWN ORCHID (100ml)", category: Category.UNISEX, price: 350.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "VIOLET SAPPHIRE", category: Category.UNISEX, price: 350.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "DIRHAM WARDI", category: Category.FEMME, price: 400.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "BADEE AL OUD LATTAFA", category: Category.UNISEX, price: 700.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "ARABIAN OUD", category: Category.UNISEX, price: 2500.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "YARA TOUS LATTAFA", category: Category.UNISEX, price: 500.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "KISMET ANGEL", category: Category.FEMME, price: 600.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "ASDAAF LATTAFA", category: Category.UNISEX, price: 600.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "24C PURE GOLD LATTAFA", category: Category.UNISEX, price: 300.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "AL DUR LATTAFA", category: Category.UNISEX, price: 500.0, size: "100ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "YARA LATTAFA (50ml)", category: Category.FEMME, price: 250.0, size: "50ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "NOW", category: Category.UNISEX, price: 200.0, size: "50ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "SUAVE", category: Category.HOMME, price: 200.0, size: "50ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "ZARA MAN", category: Category.HOMME, price: 200.0, size: "50ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "HEIBAH", category: Category.FEMME, price: 150.0, size: "50ml", imageUrl: "/images/perfumes/placeholder.png" },
    { name: "BROWN ORCHID (50ml)", category: Category.UNISEX, price: 200.0, size: "50ml", imageUrl: "/images/perfumes/placeholder.png" },
  ];

  await prisma.product.createMany({ data: products });
  console.log("Seeded Leruo Lux Scents catalog successfully.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

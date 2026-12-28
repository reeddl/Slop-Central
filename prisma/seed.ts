import { PrismaClient } from "@prisma/client";
import { SAMPLE_BOWLS } from "../lib/sample-bowls";

/** Adds the starter bowls as live bowls. Bowls whose URL name already exists are left alone. */
const prisma = new PrismaClient();

async function main() {
  let added = 0;
  for (const bowl of SAMPLE_BOWLS) {
    const exists = await prisma.bowl.findUnique({ where: { slug: bowl.slug } });
    if (exists) continue;
    await prisma.bowl.create({ data: { ...bowl, status: "PUBLISHED" } });
    added++;
  }
  console.log(`Added ${added} starter bowl(s).`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

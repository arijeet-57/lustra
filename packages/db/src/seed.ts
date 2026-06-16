import bcrypt from "bcryptjs";
import { prisma } from "./index";

async function main() {
  const email = process.env["ADMIN_EMAIL"] ?? "admin@lustra.dev";
  const password = process.env["ADMIN_PASSWORD"] ?? "changeme123";

  const hashed = await bcrypt.hash(password, 10);

  const admin = await prisma.user.upsert({
    where: { email },
    update: { password: hashed, role: "ADMIN" },
    create: { email, name: "Admin", password: hashed, role: "ADMIN" },
  });

  console.log(`Admin user ready: ${admin.email}`);

  const categoryNames = ["Landing Pages", "Dashboards", "Admin Panels", "Portfolios"];
  for (const name of categoryNames) {
    const slug = name.toLowerCase().replace(/\s+/g, "-");
    await prisma.category.upsert({
      where: { slug },
      update: {},
      create: { name, slug },
    });
  }

  console.log(`Seeded ${categoryNames.length} categories`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

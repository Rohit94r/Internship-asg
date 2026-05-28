import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.user.upsert({
    where: { email: "demo@explainmycode.ai" },
    update: {},
    create: {
      email: "demo@explainmycode.ai",
      name: "Demo Architect",
      repositories: {
        create: {
          name: "lovable-saas-starter",
          source: "DEMO",
          language: "TypeScript",
          framework: "Next.js",
          fileCount: 186,
          analyses: {
            create: {
              status: "COMPLETE",
              summary:
                "Repository is shippable with attention needed around API duplication, indexes, and component boundaries.",
              productionScore: 84,
              securityScore: 78,
              scalabilityScore: 81,
              aiQualityScore: 88,
            },
          },
        },
      },
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });

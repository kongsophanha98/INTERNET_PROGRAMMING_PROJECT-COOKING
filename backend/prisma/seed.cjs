require('dotenv').config();
const { PrismaClient } = require('../generated/prisma');

const prisma = new PrismaClient();

async function main() {
  const garlic = await prisma.ingredient.upsert({
    where: { name: 'Garlic' },
    update: {},
    create: { name: 'Garlic', unit: 'cloves' },
  });

  const oliveOil = await prisma.ingredient.upsert({
    where: { name: 'Olive Oil' },
    update: {},
    create: { name: 'Olive Oil', unit: 'tbsp' },
  });

  const recipe = await prisma.recipe.create({
    data: {
      title: 'Garlic Herb Pan Chicken',
      description: 'Quick pan-seared chicken with garlic and olive oil.',
      ingredients: {
        create: [
          { ingredientId: garlic.id, quantity: 4 },
          { ingredientId: oliveOil.id, quantity: 2 },
        ],
      },
    },
  });

  await prisma.booking.create({
    data: {
      recipeId: recipe.id,
      guestName: 'Sample Guest',
      servings: 2,
    },
  });

  console.log('Seeded Garlic, Olive Oil, Garlic Herb Pan Chicken, and Sample Guest booking.');
}

main()
  .catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
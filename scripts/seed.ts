import { PrismaClient } from '@prisma/client';
import { samplePosts } from '../src/lib/seed-data';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // Find your actual admin user account
  const user = await prisma.user.findFirst({
    where: {
      OR: [
        { email: 'chg@claygendron.io' },
        { name: 'ClayGendron' }
      ]
    }
  });

  if (!user) {
    console.error('❌ Admin user not found. Please sign in with GitHub first to create your user account.');
    return;
  }

  console.log(`✅ Created/found user: ${user.name} (${user.email})`);

  // Clear existing posts
  await prisma.post.deleteMany();
  console.log('🗑️  Cleared existing posts');

  // Create sample posts
  for (const postData of samplePosts) {
    const post = await prisma.post.create({
      data: {
        ...postData,
        authorId: user.id,
      },
    });
    console.log(`📝 Created post: ${post.title}`);
  }

  console.log(`🎉 Successfully seeded ${samplePosts.length} posts!`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
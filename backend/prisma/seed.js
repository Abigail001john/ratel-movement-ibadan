const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create Zones (Ibadan areas)
  const zones = [
    { name: 'Bodija', description: 'Bodija area' },
    { name: 'Challenge', description: 'Challenge area' },
    { name: 'Mokola', description: 'Mokola area' },
    { name: 'Sango', description: 'Sango area' },
    { name: 'Iwo Road', description: 'Iwo Road area' },
    { name: 'Ring Road', description: 'Ring Road area' },
    { name: 'Agodi', description: 'Agodi area' },
    { name: 'Oke-Ado', description: 'Oke-Ado area' },
    { name: 'Dugbe', description: 'Dugbe area' },
    { name: 'UI', description: 'University of Ibadan area' },
    { name: 'Jericho', description: 'Jericho area' },
    { name: 'New Bodija', description: 'New Bodija area' },
    { name: 'Oluyole', description: 'Oluyole area' },
    { name: 'Apata', description: 'Apata area' },
    { name: 'Moniya', description: 'Moniya area' }
  ];

  console.log('Creating zones...');
  for (const zone of zones) {
    await prisma.zone.upsert({
      where: { name: zone.name },
      update: {},
      create: zone
    });
  }

  // Create Admin User
  const passwordHash = await bcrypt.hash('admin123', 10);
  
  console.log('Creating admin user...');
  const admin = await prisma.user.upsert({
    where: { email: 'admin@ratelibadan.org' },
    update: {},
    create: {
      email: 'admin@ratelibadan.org',
      phone: '+2348012345678',
      passwordHash,
      firstName: 'Admin',
      lastName: 'User',
      role: 'ADMIN',
      emailVerified: true,
      phoneVerified: true,
      zoneId: 1
    }
  });

  // Create admin profile
  await prisma.userProfile.upsert({
    where: { userId: admin.id },
    update: {},
    create: {
      userId: admin.id
    }
  });

  // Create State Coordinator
  console.log('Creating state coordinator...');
  const stateCoord = await prisma.user.upsert({
    where: { email: 'coordinator@ratelibadan.org' },
    update: {},
    create: {
      email: 'coordinator@ratelibadan.org',
      phone: '+2348087654321',
      passwordHash,
      firstName: 'State',
      lastName: 'Coordinator',
      role: 'STATE_COORDINATOR',
      emailVerified: true,
      phoneVerified: true,
      zoneId: 1
    }
  });

  await prisma.userProfile.upsert({
    where: { userId: stateCoord.id },
    update: {},
    create: {
      userId: stateCoord.id
    }
  });

  // Create sample volunteers
  console.log('Creating sample volunteers...');
  const volunteers = [
    { firstName: 'Aisha', lastName: 'Olamide', email: 'aisha.o@example.com', phone: '+2348031234567', zoneId: 1 },
    { firstName: 'Chidi', lastName: 'Eze', email: 'chidi.e@example.com', phone: '+2348032345678', zoneId: 2 },
    { firstName: 'Folake', lastName: 'Adebayo', email: 'folake.a@example.com', phone: '+2348033456789', zoneId: 3 }
  ];

  for (const vol of volunteers) {
    const user = await prisma.user.upsert({
      where: { email: vol.email },
      update: {},
      create: {
        ...vol,
        passwordHash,
        role: 'VOLUNTEER'
      }
    });

    await prisma.userProfile.upsert({
      where: { userId: user.id },
      update: {},
      create: {
        userId: user.id
      }
    });
  }

  console.log('✅ Seeding completed!');
  console.log('\n📝 Login credentials:');
  console.log('Admin: admin@ratelibadan.org / admin123');
  console.log('State Coordinator: coordinator@ratelibadan.org / admin123');
  console.log('Volunteer: aisha.o@example.com / admin123');
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

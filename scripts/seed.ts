import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create Admin
  const admin = await prisma.user.upsert({
    where: { email: 'admin@luxesmile.com' },
    update: {},
    create: {
      name: 'Admin User',
      email: 'admin@luxesmile.com',
      password: 'password123', // In a real app, hash this!
      role: 'ADMIN',
    },
  });

  // Create Doctor
  const doctor = await prisma.user.upsert({
    where: { email: 'doctor@luxesmile.com' },
    update: {},
    create: {
      name: 'Dr. Sarah Jenkins',
      email: 'doctor@luxesmile.com',
      password: 'password123',
      role: 'DOCTOR',
      doctorProfile: {
        create: {
          specialization: 'Orthodontics',
          experience: 12,
          about: 'Specialist in braces and aligners with 12 years of experience.',
          availableDays: 'Monday,Tuesday,Wednesday,Thursday,Friday',
        },
      },
    },
  });

  // Create Patient
  const patient = await prisma.user.upsert({
    where: { email: 'patient@example.com' },
    update: {},
    create: {
      name: 'John Doe',
      email: 'patient@example.com',
      password: 'password123',
      role: 'PATIENT',
      patientProfile: {
        create: {
          phone: '+1 234 567 8900',
          address: '123 Main St, New York, NY',
        },
      },
    },
  });

  // Services
  const services = [
    {
      name: 'Dental Implants',
      slug: 'dental-implants',
      description: 'Advanced, permanent solutions for replacing missing teeth with natural-looking results.',
      cost: 3000,
      icon: 'shield',
      benefits: 'Permanent solution\nLooks and feels natural\nPrevents bone loss',
    },
    {
      name: 'Root Canal Treatment (RCT)',
      slug: 'root-canal-treatment',
      description: 'Painless, modern single-sitting root canal techniques to save severely damaged or infected teeth.',
      cost: 800,
      icon: 'activity',
      benefits: 'Single-sitting option\nPainless procedure\nSaves natural tooth',
    },
    {
      name: 'Orthodontics & Aligners',
      slug: 'orthodontics-aligners',
      description: 'Traditional braces and modern clear aligners (like Invisalign) to straighten your teeth perfectly.',
      cost: 4500,
      icon: 'smile',
      benefits: 'Invisible options available\nImproves bite\nEnhances appearance',
    },
    {
      name: 'Cosmetic Dentistry',
      slug: 'cosmetic-dentistry',
      description: 'Smile makeovers, teeth whitening, veneers, and high-quality ceramic crowns or bridges.',
      cost: 500,
      icon: 'sparkles',
      benefits: 'Custom smile design\nBoosts confidence\nStain removal',
    },
    {
      name: 'General & Preventive Care',
      slug: 'general-preventive-care',
      description: 'Routine check-ups, professional teeth cleaning (scaling), and protective fluoride treatments.',
      cost: 150,
      icon: 'sun',
      benefits: 'Prevents cavities\nMaintains oral hygiene\nEarly issue detection',
    },
    {
      name: 'Oral Surgery',
      slug: 'oral-surgery',
      description: 'Safe and specialized surgical procedures including complex wisdom tooth extractions.',
      cost: 600,
      icon: 'activity',
      benefits: 'Expert surgeons\nPain management\nQuick recovery',
    },
    {
      name: 'Pediatric Dentistry',
      slug: 'pediatric-dentistry',
      description: 'Gentle, specialized dental care designed specifically for children in a comforting environment.',
      cost: 200,
      icon: 'smile',
      benefits: 'Child-friendly environment\nPreventive focus\nGentle care',
    }
  ];

  for (const s of services) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: s,
      create: s,
    });
  }

  console.log('Seeding complete.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

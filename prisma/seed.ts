/**
 * prisma/seed.ts
 * Seeds the database with sample data for development.
 * Run: npm run db:seed
 */

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create a demo user
  const user = await prisma.user.upsert({
    where:  { email: "demo@callai.app" },
    update: {},
    create: {
      email: "demo@callai.app",
      name:  "Demo User",
    },
  });
  console.log("✅ User:", user.email);

  // Create their tenant
  const tenant = await prisma.tenant.upsert({
    where:  { userId: user.id },
    update: {},
    create: {
      userId:    user.id,
      slug:      "demo",
      brandName: "CallAI Demo",
    },
  });
  console.log("✅ Tenant:", tenant.slug);

  // Create sample contacts
  const contacts = await Promise.all([
    prisma.contact.upsert({
      where:  { userId_phoneNumber: { userId: user.id, phoneNumber: "+14155550192" } },
      update: {},
      create: { userId: user.id, phoneNumber: "+14155550192", name: "Sarah Chen",    email: "sarah@example.com", notes: "Prefers afternoon appointments." },
    }),
    prisma.contact.upsert({
      where:  { userId_phoneNumber: { userId: user.id, phoneNumber: "+16285550341" } },
      update: {},
      create: { userId: user.id, phoneNumber: "+16285550341", name: "Marcus Webb",   email: "marcus@acme.com",   notes: "Enterprise prospect." },
    }),
    prisma.contact.upsert({
      where:  { userId_phoneNumber: { userId: user.id, phoneNumber: "+14155550044" } },
      update: {},
      create: { userId: user.id, phoneNumber: "+14155550044", name: "Priya Nair",    email: "priya@gmail.com",   notes: "New patient, referred by Sarah." },
    }),
  ]);
  console.log(`✅ Contacts: ${contacts.length} created`);

  // Create sample call logs
  await prisma.callLog.createMany({
    skipDuplicates: true,
    data: [
      { contactId: contacts[0].id, callerNumber: "+14155550192", durationSeconds: 187, status: "ANSWERED", intent: "APPOINTMENT", aiSummary: "Booked dental cleaning for Tuesday at 3pm.", transcript: "Hi, I'd like to book a cleaning appointment for Tuesday afternoon if possible." },
      { contactId: contacts[1].id, callerNumber: "+16285550341", durationSeconds: 64,  status: "ANSWERED", intent: "INQUIRY",     aiSummary: "Asked about enterprise pricing options.",  transcript: "Can you tell me about your enterprise pricing?" },
      { contactId: contacts[2].id, callerNumber: "+14155550044", durationSeconds: 223, status: "ANSWERED", intent: "APPOINTMENT", aiSummary: "Rescheduled appointment to Wednesday 11am.", transcript: "I need to reschedule my appointment to Wednesday morning." },
      { callerNumber: "+15105550887", durationSeconds: 0, status: "MISSED", intent: "GENERAL", aiSummary: "No voicemail left. Missed call SMS sent." },
    ],
  });
  console.log("✅ Call logs created");

  // Create sample appointments
  const tomorrow   = new Date(Date.now() + 86400000);
  const nextWeek   = new Date(Date.now() + 7 * 86400000);
  const weekAfter  = new Date(Date.now() + 14 * 86400000);

  await prisma.appointment.createMany({
    skipDuplicates: true,
    data: [
      { contactId: contacts[0].id, service: "Dental Cleaning",   scheduledAt: tomorrow,  status: "CONFIRMED", confirmationSent: true  },
      { contactId: contacts[2].id, service: "Consultation",      scheduledAt: nextWeek,  status: "PENDING",   confirmationSent: false },
      { contactId: contacts[1].id, service: "Product Demo",      scheduledAt: weekAfter, status: "PENDING",   confirmationSent: false },
    ],
  });
  console.log("✅ Appointments created");

  console.log("\n🎉 Seed complete!");
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());

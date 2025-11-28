import { db } from "./db";
import { users, students, classes, notifications, fees } from "@shared/schema";
import bcrypt from "bcrypt";

async function seed() {
  console.log("🌱 Seeding database...");

  // Create demo users
  const hashedPassword = await bcrypt.hash("password", 10);

  const [parent] = await db.insert(users).values({
    email: "parent@demo.com",
    password: hashedPassword,
    role: "parent",
    name: "John Parent",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200",
  }).returning();

  const [teacher] = await db.insert(users).values({
    email: "teacher@demo.com",
    password: hashedPassword,
    role: "teacher",
    name: "Ms. Curie",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200",
  }).returning();

  const [admin] = await db.insert(users).values({
    email: "admin@demo.com",
    password: hashedPassword,
    role: "admin",
    name: "Admin User",
  }).returning();

  // Create demo student
  const [student] = await db.insert(students).values({
    parentId: parent.id,
    name: "Alex Johnson",
    grade: "10th Grade",
    section: "A",
    rollNo: 24,
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=200",
  }).returning();

  // Create demo classes
  const [mathClass] = await db.insert(classes).values({
    teacherId: teacher.id,
    name: "10th A",
    subject: "Math",
    time: "09:00 AM",
    room: "Room 101",
  }).returning();

  const [physicsClass] = await db.insert(classes).values({
    teacherId: teacher.id,
    name: "9th B",
    subject: "Math",
    time: "10:30 AM",
    room: "Room 102",
  }).returning();

  // Create demo notifications
  await db.insert(notifications).values([
    {
      userId: parent.id,
      title: "School Closed Tomorrow",
      message: "Due to heavy rainfall forecast, the school will remain closed on Nov 28th.",
      type: "alert",
      read: false,
    },
    {
      userId: parent.id,
      title: "Fee Payment Successful",
      message: "Transaction ID #88291 for $400 was successful.",
      type: "success",
      read: true,
    },
    {
      userId: teacher.id,
      title: "New Assignment Submitted",
      message: "3 students have submitted the Physics assignment.",
      type: "info",
      read: false,
    },
  ]);

  // Create demo fees
  await db.insert(fees).values({
    studentId: student.id,
    amount: 1200,
    paid: 800,
    dueDate: new Date("2025-12-05"),
    status: "pending",
  });

  console.log("✅ Seeding complete!");
}

seed().catch((error) => {
  console.error("❌ Seeding failed:", error);
  process.exit(1);
});

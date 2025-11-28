import { db, isDatabaseAvailable } from "./db";
import { 
  users, students, classes, assignments, attendance, 
  notifications, fees, schedule, messages, exams, examResults,
  announcements, transport, events, assignmentSubmissions,
  type User, type InsertUser,
  type Student, type InsertStudent,
  type Class, type InsertClass,
  type Assignment, type InsertAssignment,
  type AssignmentSubmission, type InsertAssignmentSubmission,
  type Attendance, type InsertAttendance,
  type Notification, type InsertNotification,
  type Fee, type InsertFee,
  type Schedule, type InsertSchedule,
  type Message, type InsertMessage,
  type Exam, type InsertExam,
  type ExamResult, type InsertExamResult,
  type Announcement, type InsertAnnouncement,
  type Transport, type InsertTransport,
  type Event, type InsertEvent,
} from "@shared/schema";
import { eq, and, desc, or } from "drizzle-orm";
import bcrypt from "bcrypt";

// Mock data for development when database is not available
const mockUsers: User[] = [
  { id: "u1", email: "parent@school.com", password: "$2b$10$mockpasswordhash", role: "parent", name: "John Parent", avatar: null, phone: "+1234567890", language: "en", darkMode: false, createdAt: new Date() },
  { id: "u2", email: "teacher@school.com", password: "$2b$10$mockpasswordhash", role: "teacher", name: "Ms. Marie Curie", avatar: null, phone: "+1234567891", language: "en", darkMode: false, createdAt: new Date() },
  { id: "u3", email: "admin@school.com", password: "$2b$10$mockpasswordhash", role: "admin", name: "Admin User", avatar: null, phone: "+1234567892", language: "en", darkMode: false, createdAt: new Date() },
  { id: "u4", email: "teacher2@school.com", password: "$2b$10$mockpasswordhash", role: "teacher", name: "Mr. Albert Einstein", avatar: null, phone: "+1234567893", language: "en", darkMode: false, createdAt: new Date() },
];

const mockStudents: Student[] = [
  { id: "s1", parentId: "u1", name: "Alex Johnson", grade: "10th", section: "A", rollNo: 24, avatar: null, dateOfBirth: "2010-05-15", bloodGroup: "O+" },
  { id: "s2", parentId: "u1", name: "Emma Johnson", grade: "8th", section: "B", rollNo: 12, avatar: null, dateOfBirth: "2012-03-22", bloodGroup: "A+" },
];

const mockClasses: Class[] = [
  { id: "c1", teacherId: "u2", name: "10th A", subject: "Physics", time: "09:00 AM", room: "Lab 2" },
  { id: "c2", teacherId: "u2", name: "9th B", subject: "Physics", time: "10:30 AM", room: "Lab 1" },
  { id: "c3", teacherId: "u2", name: "10th C", subject: "Physics", time: "01:00 PM", room: "Lab 2" },
  { id: "c4", teacherId: "u4", name: "10th A", subject: "Mathematics", time: "11:00 AM", room: "Room 101" },
  { id: "c5", teacherId: "u4", name: "9th B", subject: "Mathematics", time: "02:00 PM", room: "Room 102" },
];

const mockAssignments: Assignment[] = [
  { id: "a1", classId: "c1", teacherId: "u2", title: "Lab Report: Pendulum", description: "Write a detailed lab report on the pendulum experiment", subject: "Physics", dueDate: "2025-12-01", maxMarks: 50, createdAt: new Date() },
  { id: "a2", classId: "c1", teacherId: "u2", title: "Chapter 5 Problems", description: "Solve problems 1-20 from Chapter 5", subject: "Physics", dueDate: "2025-12-05", maxMarks: 100, createdAt: new Date() },
  { id: "a3", classId: "c4", teacherId: "u4", title: "Algebra Worksheet 4", description: "Complete the algebra worksheet", subject: "Mathematics", dueDate: "2025-11-28", maxMarks: 50, createdAt: new Date() },
];

const mockAttendance: Attendance[] = [
  { id: "att1", studentId: "s1", classId: "c1", date: "2025-11-27", status: "present", markedBy: "u2" },
  { id: "att2", studentId: "s1", classId: "c1", date: "2025-11-26", status: "present", markedBy: "u2" },
  { id: "att3", studentId: "s1", classId: "c1", date: "2025-11-25", status: "absent", markedBy: "u2" },
  { id: "att4", studentId: "s1", classId: "c1", date: "2025-11-24", status: "present", markedBy: "u2" },
  { id: "att5", studentId: "s1", classId: "c1", date: "2025-11-23", status: "present", markedBy: "u2" },
];

const mockNotifications: Notification[] = [
  { id: "n1", userId: "u1", title: "School Closed", message: "School will remain closed tomorrow due to heavy rain.", type: "alert", read: false, createdAt: new Date() },
  { id: "n2", userId: "u1", title: "Fee Reminder", message: "Tuition fee for December is due next week.", type: "info", read: false, createdAt: new Date() },
  { id: "n3", userId: "u2", title: "New Syllabus", message: "Updated syllabus for Physics has been uploaded.", type: "info", read: true, createdAt: new Date() },
  { id: "n4", userId: "u3", title: "System Update", message: "System maintenance scheduled for tonight.", type: "warning", read: false, createdAt: new Date() },
];

const mockFees: Fee[] = [
  { id: "f1", studentId: "s1", amount: 1200, paid: 800, dueDate: "2025-12-05", status: "pending", term: "Q4", description: "Quarterly Fee" },
  { id: "f2", studentId: "s2", amount: 1200, paid: 1200, dueDate: "2025-11-15", status: "paid", term: "Q4", description: "Quarterly Fee" },
];

const mockSchedule: Schedule[] = [
  { id: "sch1", classId: "c1", day: "Monday", startTime: "09:00", endTime: "09:45" },
  { id: "sch2", classId: "c4", day: "Monday", startTime: "10:00", endTime: "10:45" },
  { id: "sch3", classId: "c1", day: "Tuesday", startTime: "09:00", endTime: "09:45" },
  { id: "sch4", classId: "c4", day: "Tuesday", startTime: "11:00", endTime: "11:45" },
  { id: "sch5", classId: "c1", day: "Wednesday", startTime: "10:00", endTime: "10:45" },
];

const mockMessages: Message[] = [
  { id: "m1", senderId: "u1", receiverId: "u2", text: "Hello Ms. Curie, I wanted to ask about Alex's physics progress.", read: true, createdAt: new Date(Date.now() - 86400000) },
  { id: "m2", senderId: "u2", receiverId: "u1", text: "Hi John! Alex is doing great. He's shown significant improvement in the last few weeks.", read: true, createdAt: new Date(Date.now() - 85000000) },
  { id: "m3", senderId: "u1", receiverId: "u2", text: "That's wonderful to hear! Thank you for the update.", read: false, createdAt: new Date(Date.now() - 84000000) },
];

const mockExams: Exam[] = [
  { id: "e1", name: "Quarterly Exam - Physics", type: "quarterly", subject: "Physics", classId: "c1", date: "2025-12-15", startTime: "09:00", endTime: "12:00", maxMarks: 100, passingMarks: 35, theoryMarks: 80, practicalMarks: 20, createdBy: "u2", createdAt: new Date() },
  { id: "e2", name: "Unit Test 3 - Physics", type: "unit_test", subject: "Physics", classId: "c1", date: "2025-12-01", startTime: "10:00", endTime: "11:00", maxMarks: 50, passingMarks: 18, theoryMarks: 50, practicalMarks: 0, createdBy: "u2", createdAt: new Date() },
  { id: "e3", name: "Half Yearly - Mathematics", type: "half_yearly", subject: "Mathematics", classId: "c4", date: "2025-12-20", startTime: "09:00", endTime: "12:00", maxMarks: 100, passingMarks: 35, theoryMarks: 100, practicalMarks: 0, createdBy: "u4", createdAt: new Date() },
];

const mockExamResults: ExamResult[] = [
  { id: "er1", examId: "e2", studentId: "s1", theoryMarks: 42, practicalMarks: null, totalMarks: 42, grade: "A2", rank: 3, remarks: "Good performance", gradedBy: "u2", gradedAt: new Date() },
];

const mockAnnouncements: Announcement[] = [
  { id: "ann1", title: "Winter Break Schedule", content: "School will remain closed from December 25th to January 2nd for winter break.", type: "holiday", targetRole: "all", priority: "high", createdBy: "u3", createdAt: new Date(), expiresAt: null },
  { id: "ann2", title: "Parent-Teacher Meeting", content: "PTM scheduled for December 10th. All parents are requested to attend.", type: "event", targetRole: "parent", priority: "high", createdBy: "u3", createdAt: new Date(), expiresAt: null },
  { id: "ann3", title: "Sports Day Announcement", content: "Annual sports day will be held on December 18th. Students should bring sportswear.", type: "event", targetRole: "all", priority: "normal", createdBy: "u3", createdAt: new Date(), expiresAt: null },
];

const mockTransport: Transport[] = [
  { id: "t1", studentId: "s1", busNumber: "Bus 7", routeName: "Downtown Route", pickupTime: "07:30", dropTime: "15:30", pickupLocation: "Main Street Junction", driverName: "Mr. Johnson", driverPhone: "+1234567899" },
  { id: "t2", studentId: "s2", busNumber: "Bus 7", routeName: "Downtown Route", pickupTime: "07:30", dropTime: "15:30", pickupLocation: "Main Street Junction", driverName: "Mr. Johnson", driverPhone: "+1234567899" },
];

const mockEvents: Event[] = [
  { id: "ev1", title: "Parent-Teacher Meeting", description: "Quarterly PTM for all classes", date: "2025-12-10", startTime: "09:00", endTime: "14:00", type: "meeting", createdBy: "u3", createdAt: new Date() },
  { id: "ev2", title: "Annual Sports Day", description: "Annual sports competition for all students", date: "2025-12-18", startTime: "08:00", endTime: "16:00", type: "event", createdBy: "u3", createdAt: new Date() },
  { id: "ev3", title: "Christmas Break Starts", description: "Winter vacation begins", date: "2025-12-25", startTime: null, endTime: null, type: "holiday", createdBy: "u3", createdAt: new Date() },
];

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, data: Partial<User>): Promise<User | undefined>;
  getStudentsByParent(parentId: string): Promise<Student[]>;
  getStudent(id: string): Promise<Student | undefined>;
  getAllStudents(): Promise<Student[]>;
  getClassesByTeacher(teacherId: string): Promise<Class[]>;
  getClass(id: string): Promise<Class | undefined>;
  getAllClasses(): Promise<Class[]>;
  getAssignmentsByClass(classId: string): Promise<Assignment[]>;
  getAllAssignments(): Promise<Assignment[]>;
  createAssignment(assignment: InsertAssignment): Promise<Assignment>;
  getAttendanceByStudent(studentId: string): Promise<Attendance[]>;
  markAttendance(attendance: InsertAttendance): Promise<Attendance>;
  getNotificationsByUser(userId: string): Promise<Notification[]>;
  createNotification(notification: InsertNotification): Promise<Notification>;
  markNotificationRead(id: string): Promise<void>;
  getFeesByStudent(studentId: string): Promise<Fee[]>;
  getAllFees(): Promise<Fee[]>;
  getScheduleByClass(classId: string): Promise<Schedule[]>;
  getMessagesBetweenUsers(user1: string, user2: string): Promise<Message[]>;
  createMessage(message: InsertMessage): Promise<Message>;
  getAllUsers(): Promise<User[]>;
  getTeachers(): Promise<User[]>;
  getParents(): Promise<User[]>;
  getExamsByClass(classId: string): Promise<Exam[]>;
  getAllExams(): Promise<Exam[]>;
  createExam(exam: InsertExam): Promise<Exam>;
  getExamResults(examId: string): Promise<ExamResult[]>;
  getResultsByStudent(studentId: string): Promise<ExamResult[]>;
  createExamResult(result: InsertExamResult): Promise<ExamResult>;
  updateExamResult(id: string, data: Partial<ExamResult>): Promise<ExamResult | undefined>;
  getAnnouncements(): Promise<Announcement[]>;
  createAnnouncement(announcement: InsertAnnouncement): Promise<Announcement>;
  getTransportByStudent(studentId: string): Promise<Transport | undefined>;
  getEvents(): Promise<Event[]>;
  createEvent(event: InsertEvent): Promise<Event>;
}

export class MockStorage implements IStorage {
  private users = [...mockUsers];
  private students = [...mockStudents];
  private classes = [...mockClasses];
  private assignments = [...mockAssignments];
  private attendanceRecords = [...mockAttendance];
  private notificationsList = [...mockNotifications];
  private feesList = [...mockFees];
  private scheduleList = [...mockSchedule];
  private messagesList = [...mockMessages];
  private examsList = [...mockExams];
  private examResultsList = [...mockExamResults];
  private announcementsList = [...mockAnnouncements];
  private transportList = [...mockTransport];
  private eventsList = [...mockEvents];

  constructor() {
    this.initPasswords();
  }

  private async initPasswords() {
    const hashedPassword = await bcrypt.hash("password123", 10);
    this.users = this.users.map(u => ({ ...u, password: hashedPassword }));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.find(u => u.id === id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return this.users.find(u => u.email === email);
  }

  async createUser(user: InsertUser): Promise<User> {
    const newUser: User = {
      id: `u${Date.now()}`,
      email: user.email,
      password: user.password,
      role: user.role,
      name: user.name,
      avatar: user.avatar ?? null,
      phone: user.phone ?? null,
      language: user.language ?? "en",
      darkMode: user.darkMode ?? false,
      createdAt: new Date(),
    };
    this.users.push(newUser);
    return newUser;
  }

  async updateUser(id: string, data: Partial<User>): Promise<User | undefined> {
    const index = this.users.findIndex(u => u.id === id);
    if (index === -1) return undefined;
    this.users[index] = { ...this.users[index], ...data };
    return this.users[index];
  }

  async getStudentsByParent(parentId: string): Promise<Student[]> {
    return this.students.filter(s => s.parentId === parentId);
  }

  async getStudent(id: string): Promise<Student | undefined> {
    return this.students.find(s => s.id === id);
  }

  async getAllStudents(): Promise<Student[]> {
    return this.students;
  }

  async getClassesByTeacher(teacherId: string): Promise<Class[]> {
    return this.classes.filter(c => c.teacherId === teacherId);
  }

  async getClass(id: string): Promise<Class | undefined> {
    return this.classes.find(c => c.id === id);
  }

  async getAllClasses(): Promise<Class[]> {
    return this.classes;
  }

  async getAssignmentsByClass(classId: string): Promise<Assignment[]> {
    return this.assignments.filter(a => a.classId === classId);
  }

  async getAllAssignments(): Promise<Assignment[]> {
    return this.assignments;
  }

  async createAssignment(assignment: InsertAssignment): Promise<Assignment> {
    const newAssignment: Assignment = {
      id: `a${Date.now()}`,
      classId: assignment.classId,
      teacherId: assignment.teacherId,
      title: assignment.title,
      description: assignment.description ?? null,
      subject: assignment.subject,
      dueDate: assignment.dueDate,
      maxMarks: assignment.maxMarks ?? 100,
      createdAt: new Date(),
    };
    this.assignments.push(newAssignment);
    return newAssignment;
  }

  async getAttendanceByStudent(studentId: string): Promise<Attendance[]> {
    return this.attendanceRecords.filter(a => a.studentId === studentId);
  }

  async markAttendance(att: InsertAttendance): Promise<Attendance> {
    const newAttendance: Attendance = {
      id: `att${Date.now()}`,
      studentId: att.studentId,
      classId: att.classId,
      date: att.date,
      status: att.status,
      markedBy: att.markedBy,
    };
    this.attendanceRecords.push(newAttendance);
    return newAttendance;
  }

  async getNotificationsByUser(userId: string): Promise<Notification[]> {
    return this.notificationsList.filter(n => n.userId === userId);
  }

  async createNotification(notification: InsertNotification): Promise<Notification> {
    const newNotification: Notification = {
      id: `n${Date.now()}`,
      userId: notification.userId,
      title: notification.title,
      message: notification.message,
      type: notification.type,
      read: notification.read ?? false,
      createdAt: new Date(),
    };
    this.notificationsList.push(newNotification);
    return newNotification;
  }

  async markNotificationRead(id: string): Promise<void> {
    const notification = this.notificationsList.find(n => n.id === id);
    if (notification) {
      notification.read = true;
    }
  }

  async getFeesByStudent(studentId: string): Promise<Fee[]> {
    return this.feesList.filter(f => f.studentId === studentId);
  }

  async getAllFees(): Promise<Fee[]> {
    return this.feesList;
  }

  async getScheduleByClass(classId: string): Promise<Schedule[]> {
    return this.scheduleList.filter(s => s.classId === classId);
  }

  async getMessagesBetweenUsers(user1: string, user2: string): Promise<Message[]> {
    return this.messagesList.filter(m => 
      (m.senderId === user1 && m.receiverId === user2) ||
      (m.senderId === user2 && m.receiverId === user1)
    ).sort((a, b) => new Date(a.createdAt!).getTime() - new Date(b.createdAt!).getTime());
  }

  async createMessage(message: InsertMessage): Promise<Message> {
    const newMessage: Message = {
      id: `m${Date.now()}`,
      senderId: message.senderId,
      receiverId: message.receiverId,
      text: message.text,
      read: message.read ?? false,
      createdAt: new Date(),
    };
    this.messagesList.push(newMessage);
    return newMessage;
  }

  async getAllUsers(): Promise<User[]> {
    return this.users;
  }

  async getTeachers(): Promise<User[]> {
    return this.users.filter(u => u.role === "teacher");
  }

  async getParents(): Promise<User[]> {
    return this.users.filter(u => u.role === "parent");
  }

  async getExamsByClass(classId: string): Promise<Exam[]> {
    return this.examsList.filter(e => e.classId === classId);
  }

  async getAllExams(): Promise<Exam[]> {
    return this.examsList;
  }

  async createExam(exam: InsertExam): Promise<Exam> {
    const newExam: Exam = {
      id: `e${Date.now()}`,
      name: exam.name,
      type: exam.type,
      subject: exam.subject,
      classId: exam.classId,
      date: exam.date,
      startTime: exam.startTime,
      endTime: exam.endTime,
      maxMarks: exam.maxMarks ?? 100,
      passingMarks: exam.passingMarks ?? 35,
      theoryMarks: exam.theoryMarks ?? 80,
      practicalMarks: exam.practicalMarks ?? 20,
      createdBy: exam.createdBy,
      createdAt: new Date(),
    };
    this.examsList.push(newExam);
    return newExam;
  }

  async getExamResults(examId: string): Promise<ExamResult[]> {
    return this.examResultsList.filter(r => r.examId === examId);
  }

  async getResultsByStudent(studentId: string): Promise<ExamResult[]> {
    return this.examResultsList.filter(r => r.studentId === studentId);
  }

  async createExamResult(result: InsertExamResult): Promise<ExamResult> {
    const newResult: ExamResult = {
      id: `er${Date.now()}`,
      examId: result.examId,
      studentId: result.studentId,
      theoryMarks: result.theoryMarks ?? null,
      practicalMarks: result.practicalMarks ?? null,
      totalMarks: result.totalMarks ?? null,
      grade: result.grade ?? null,
      rank: result.rank ?? null,
      remarks: result.remarks ?? null,
      gradedBy: result.gradedBy ?? null,
      gradedAt: new Date(),
    };
    this.examResultsList.push(newResult);
    return newResult;
  }

  async updateExamResult(id: string, data: Partial<ExamResult>): Promise<ExamResult | undefined> {
    const index = this.examResultsList.findIndex(r => r.id === id);
    if (index === -1) return undefined;
    this.examResultsList[index] = { ...this.examResultsList[index], ...data };
    return this.examResultsList[index];
  }

  async getAnnouncements(): Promise<Announcement[]> {
    return this.announcementsList;
  }

  async createAnnouncement(announcement: InsertAnnouncement): Promise<Announcement> {
    const newAnnouncement: Announcement = {
      id: `ann${Date.now()}`,
      title: announcement.title,
      content: announcement.content,
      type: announcement.type,
      targetRole: announcement.targetRole ?? null,
      priority: announcement.priority ?? "normal",
      createdBy: announcement.createdBy,
      createdAt: new Date(),
      expiresAt: announcement.expiresAt ?? null,
    };
    this.announcementsList.push(newAnnouncement);
    return newAnnouncement;
  }

  async getTransportByStudent(studentId: string): Promise<Transport | undefined> {
    return this.transportList.find(t => t.studentId === studentId);
  }

  async getEvents(): Promise<Event[]> {
    return this.eventsList;
  }

  async createEvent(event: InsertEvent): Promise<Event> {
    const newEvent: Event = {
      id: `ev${Date.now()}`,
      title: event.title,
      description: event.description ?? null,
      date: event.date,
      startTime: event.startTime ?? null,
      endTime: event.endTime ?? null,
      type: event.type,
      createdBy: event.createdBy,
      createdAt: new Date(),
    };
    this.eventsList.push(newEvent);
    return newEvent;
  }
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    if (!db) return undefined;
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    if (!db) return undefined;
    const result = await db.select().from(users).where(eq(users.email, email));
    return result[0];
  }

  async createUser(user: InsertUser): Promise<User> {
    if (!db) throw new Error("Database not available");
    const result = await db.insert(users).values(user).returning();
    return result[0];
  }

  async updateUser(id: string, data: Partial<User>): Promise<User | undefined> {
    if (!db) return undefined;
    const result = await db.update(users).set(data).where(eq(users.id, id)).returning();
    return result[0];
  }

  async getStudentsByParent(parentId: string): Promise<Student[]> {
    if (!db) return [];
    return await db.select().from(students).where(eq(students.parentId, parentId));
  }

  async getStudent(id: string): Promise<Student | undefined> {
    if (!db) return undefined;
    const result = await db.select().from(students).where(eq(students.id, id));
    return result[0];
  }

  async getAllStudents(): Promise<Student[]> {
    if (!db) return [];
    return await db.select().from(students);
  }

  async getClassesByTeacher(teacherId: string): Promise<Class[]> {
    if (!db) return [];
    return await db.select().from(classes).where(eq(classes.teacherId, teacherId));
  }

  async getClass(id: string): Promise<Class | undefined> {
    if (!db) return undefined;
    const result = await db.select().from(classes).where(eq(classes.id, id));
    return result[0];
  }

  async getAllClasses(): Promise<Class[]> {
    if (!db) return [];
    return await db.select().from(classes);
  }

  async getAssignmentsByClass(classId: string): Promise<Assignment[]> {
    if (!db) return [];
    return await db.select().from(assignments).where(eq(assignments.classId, classId)).orderBy(desc(assignments.dueDate));
  }

  async getAllAssignments(): Promise<Assignment[]> {
    if (!db) return [];
    return await db.select().from(assignments).orderBy(desc(assignments.dueDate));
  }

  async createAssignment(assignment: InsertAssignment): Promise<Assignment> {
    if (!db) throw new Error("Database not available");
    const result = await db.insert(assignments).values(assignment).returning();
    return result[0];
  }

  async getAttendanceByStudent(studentId: string): Promise<Attendance[]> {
    if (!db) return [];
    return await db.select().from(attendance).where(eq(attendance.studentId, studentId)).orderBy(desc(attendance.date));
  }

  async markAttendance(att: InsertAttendance): Promise<Attendance> {
    if (!db) throw new Error("Database not available");
    const result = await db.insert(attendance).values(att).returning();
    return result[0];
  }

  async getNotificationsByUser(userId: string): Promise<Notification[]> {
    if (!db) return [];
    return await db.select().from(notifications).where(eq(notifications.userId, userId)).orderBy(desc(notifications.createdAt));
  }

  async createNotification(notification: InsertNotification): Promise<Notification> {
    if (!db) throw new Error("Database not available");
    const result = await db.insert(notifications).values(notification).returning();
    return result[0];
  }

  async markNotificationRead(id: string): Promise<void> {
    if (!db) return;
    await db.update(notifications).set({ read: true }).where(eq(notifications.id, id));
  }

  async getFeesByStudent(studentId: string): Promise<Fee[]> {
    if (!db) return [];
    return await db.select().from(fees).where(eq(fees.studentId, studentId));
  }

  async getAllFees(): Promise<Fee[]> {
    if (!db) return [];
    return await db.select().from(fees);
  }

  async getScheduleByClass(classId: string): Promise<Schedule[]> {
    if (!db) return [];
    return await db.select().from(schedule).where(eq(schedule.classId, classId));
  }

  async getMessagesBetweenUsers(user1: string, user2: string): Promise<Message[]> {
    if (!db) return [];
    return await db.select().from(messages)
      .where(
        or(
          and(eq(messages.senderId, user1), eq(messages.receiverId, user2)),
          and(eq(messages.senderId, user2), eq(messages.receiverId, user1))
        )
      )
      .orderBy(messages.createdAt);
  }

  async createMessage(message: InsertMessage): Promise<Message> {
    if (!db) throw new Error("Database not available");
    const result = await db.insert(messages).values(message).returning();
    return result[0];
  }

  async getAllUsers(): Promise<User[]> {
    if (!db) return [];
    return await db.select().from(users);
  }

  async getTeachers(): Promise<User[]> {
    if (!db) return [];
    return await db.select().from(users).where(eq(users.role, "teacher"));
  }

  async getParents(): Promise<User[]> {
    if (!db) return [];
    return await db.select().from(users).where(eq(users.role, "parent"));
  }

  async getExamsByClass(classId: string): Promise<Exam[]> {
    if (!db) return [];
    return await db.select().from(exams).where(eq(exams.classId, classId)).orderBy(desc(exams.date));
  }

  async getAllExams(): Promise<Exam[]> {
    if (!db) return [];
    return await db.select().from(exams).orderBy(desc(exams.date));
  }

  async createExam(exam: InsertExam): Promise<Exam> {
    if (!db) throw new Error("Database not available");
    const result = await db.insert(exams).values(exam).returning();
    return result[0];
  }

  async getExamResults(examId: string): Promise<ExamResult[]> {
    if (!db) return [];
    return await db.select().from(examResults).where(eq(examResults.examId, examId));
  }

  async getResultsByStudent(studentId: string): Promise<ExamResult[]> {
    if (!db) return [];
    return await db.select().from(examResults).where(eq(examResults.studentId, studentId));
  }

  async createExamResult(result: InsertExamResult): Promise<ExamResult> {
    if (!db) throw new Error("Database not available");
    const resultData = await db.insert(examResults).values(result).returning();
    return resultData[0];
  }

  async updateExamResult(id: string, data: Partial<ExamResult>): Promise<ExamResult | undefined> {
    if (!db) return undefined;
    const result = await db.update(examResults).set(data).where(eq(examResults.id, id)).returning();
    return result[0];
  }

  async getAnnouncements(): Promise<Announcement[]> {
    if (!db) return [];
    return await db.select().from(announcements).orderBy(desc(announcements.createdAt));
  }

  async createAnnouncement(announcement: InsertAnnouncement): Promise<Announcement> {
    if (!db) throw new Error("Database not available");
    const result = await db.insert(announcements).values(announcement).returning();
    return result[0];
  }

  async getTransportByStudent(studentId: string): Promise<Transport | undefined> {
    if (!db) return undefined;
    const result = await db.select().from(transport).where(eq(transport.studentId, studentId));
    return result[0];
  }

  async getEvents(): Promise<Event[]> {
    if (!db) return [];
    return await db.select().from(events).orderBy(desc(events.date));
  }

  async createEvent(event: InsertEvent): Promise<Event> {
    if (!db) throw new Error("Database not available");
    const result = await db.insert(events).values(event).returning();
    return result[0];
  }
}

// Use mock storage when database is not available
export const storage: IStorage = isDatabaseAvailable() ? new DatabaseStorage() : new MockStorage();

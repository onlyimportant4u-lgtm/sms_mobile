import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertUserSchema, insertAssignmentSchema, insertNotificationSchema, 
  insertMessageSchema, insertExamSchema, insertExamResultSchema,
  insertAnnouncementSchema, insertEventSchema
} from "@shared/schema";
import bcrypt from "bcrypt";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Auth Routes
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      const user = await storage.getUserByEmail(email);
      
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const isValid = await bcrypt.compare(password, user.password);
      if (!isValid) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      req.session.userId = user.id;
      req.session.role = user.role;
      
      res.json({ 
        user: { 
          id: user.id, 
          email: user.email, 
          name: user.name, 
          role: user.role,
          avatar: user.avatar,
          phone: user.phone,
          language: user.language,
          darkMode: user.darkMode,
        } 
      });
    } catch (error) {
      res.status(500).json({ error: "Login failed" });
    }
  });

  app.post("/api/auth/register", async (req, res) => {
    try {
      const validatedData = insertUserSchema.parse(req.body);
      const hashedPassword = await bcrypt.hash(validatedData.password, 10);
      
      const user = await storage.createUser({
        ...validatedData,
        password: hashedPassword,
      });

      req.session.userId = user.id;
      req.session.role = user.role;
      
      res.json({ 
        user: { 
          id: user.id, 
          email: user.email, 
          name: user.name, 
          role: user.role,
          avatar: user.avatar 
        } 
      });
    } catch (error) {
      res.status(400).json({ error: "Registration failed" });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ error: "Logout failed" });
      }
      res.json({ message: "Logged out successfully" });
    });
  });

  app.get("/api/auth/me", async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const user = await storage.getUser(req.session.userId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json({ 
      user: { 
        id: user.id, 
        email: user.email, 
        name: user.name, 
        role: user.role,
        avatar: user.avatar,
        phone: user.phone,
        language: user.language,
        darkMode: user.darkMode,
      } 
    });
  });

  app.patch("/api/auth/profile", async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const { name, phone, language, darkMode } = req.body;
    const user = await storage.updateUser(req.session.userId, { name, phone, language, darkMode });
    
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json({ user });
  });

  // User Routes
  app.get("/api/users", async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }
    const allUsers = await storage.getAllUsers();
    res.json(allUsers.map(u => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role,
      avatar: u.avatar,
    })));
  });

  app.get("/api/users/teachers", async (req, res) => {
    const teachers = await storage.getTeachers();
    res.json(teachers.map(t => ({
      id: t.id,
      name: t.name,
      email: t.email,
      avatar: t.avatar,
    })));
  });

  app.get("/api/users/parents", async (req, res) => {
    const parents = await storage.getParents();
    res.json(parents.map(p => ({
      id: p.id,
      name: p.name,
      email: p.email,
      avatar: p.avatar,
    })));
  });

  // Student Routes
  app.get("/api/students", async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    if (req.session.role === "parent") {
      const students = await storage.getStudentsByParent(req.session.userId);
      res.json(students);
    } else {
      const students = await storage.getAllStudents();
      res.json(students);
    }
  });

  app.get("/api/students/:id", async (req, res) => {
    const student = await storage.getStudent(req.params.id);
    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.json(student);
  });

  app.get("/api/students/:id/attendance", async (req, res) => {
    const attendanceRecords = await storage.getAttendanceByStudent(req.params.id);
    res.json(attendanceRecords);
  });

  app.get("/api/students/:id/fees", async (req, res) => {
    const feeRecords = await storage.getFeesByStudent(req.params.id);
    res.json(feeRecords);
  });

  app.get("/api/students/:id/results", async (req, res) => {
    const results = await storage.getResultsByStudent(req.params.id);
    res.json(results);
  });

  app.get("/api/students/:id/transport", async (req, res) => {
    const transportInfo = await storage.getTransportByStudent(req.params.id);
    res.json(transportInfo || null);
  });

  // Class Routes
  app.get("/api/classes", async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    if (req.session.role === "teacher") {
      const classes = await storage.getClassesByTeacher(req.session.userId);
      res.json(classes);
    } else {
      const classes = await storage.getAllClasses();
      res.json(classes);
    }
  });

  app.get("/api/classes/:id", async (req, res) => {
    const classData = await storage.getClass(req.params.id);
    if (!classData) {
      return res.status(404).json({ error: "Class not found" });
    }
    res.json(classData);
  });

  app.get("/api/classes/:id/assignments", async (req, res) => {
    const classAssignments = await storage.getAssignmentsByClass(req.params.id);
    res.json(classAssignments);
  });

  app.post("/api/classes/:id/assignments", async (req, res) => {
    try {
      const validatedData = insertAssignmentSchema.parse({
        ...req.body,
        classId: req.params.id,
        teacherId: req.session.userId,
      });
      
      const assignment = await storage.createAssignment(validatedData);
      res.json(assignment);
    } catch (error) {
      res.status(400).json({ error: "Failed to create assignment" });
    }
  });

  app.get("/api/classes/:id/schedule", async (req, res) => {
    const scheduleData = await storage.getScheduleByClass(req.params.id);
    res.json(scheduleData);
  });

  app.get("/api/classes/:id/exams", async (req, res) => {
    const examData = await storage.getExamsByClass(req.params.id);
    res.json(examData);
  });

  // Assignments
  app.get("/api/assignments", async (req, res) => {
    const allAssignments = await storage.getAllAssignments();
    res.json(allAssignments);
  });

  // Attendance
  app.post("/api/attendance", async (req, res) => {
    try {
      const { studentId, classId, date, status } = req.body;
      const record = await storage.markAttendance({
        studentId,
        classId,
        date,
        status,
        markedBy: req.session.userId!,
      });
      res.json(record);
    } catch (error) {
      res.status(400).json({ error: "Failed to mark attendance" });
    }
  });

  // Notifications
  app.get("/api/notifications", async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const userNotifications = await storage.getNotificationsByUser(req.session.userId);
    res.json(userNotifications);
  });

  app.post("/api/notifications", async (req, res) => {
    try {
      const validatedData = insertNotificationSchema.parse({
        ...req.body,
        userId: req.body.userId || req.session.userId,
      });
      
      const notification = await storage.createNotification(validatedData);
      res.json(notification);
    } catch (error) {
      res.status(400).json({ error: "Failed to create notification" });
    }
  });

  app.patch("/api/notifications/:id/read", async (req, res) => {
    await storage.markNotificationRead(req.params.id);
    res.json({ message: "Notification marked as read" });
  });

  // Messages
  app.get("/api/messages/contacts", async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const currentRole = req.session.role;
    let contacts: any[] = [];

    if (currentRole === "parent") {
      contacts = await storage.getTeachers();
    } else if (currentRole === "teacher") {
      contacts = await storage.getParents();
    } else if (currentRole === "admin") {
      const allUsers = await storage.getAllUsers();
      contacts = allUsers.filter(u => u.id !== req.session.userId);
    }

    res.json(contacts.map(c => ({
      id: c.id,
      name: c.name,
      email: c.email,
      role: c.role,
      avatar: c.avatar,
    })));
  });

  app.get("/api/messages/:userId", async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const userMessages = await storage.getMessagesBetweenUsers(
      req.session.userId,
      req.params.userId
    );
    res.json(userMessages);
  });

  app.post("/api/messages", async (req, res) => {
    try {
      const validatedData = insertMessageSchema.parse({
        ...req.body,
        senderId: req.session.userId,
      });
      
      const message = await storage.createMessage(validatedData);
      res.json(message);
    } catch (error) {
      res.status(400).json({ error: "Failed to send message" });
    }
  });

  // Exams
  app.get("/api/exams", async (req, res) => {
    const allExams = await storage.getAllExams();
    res.json(allExams);
  });

  app.post("/api/exams", async (req, res) => {
    try {
      const validatedData = insertExamSchema.parse({
        ...req.body,
        createdBy: req.session.userId,
      });
      
      const exam = await storage.createExam(validatedData);
      res.json(exam);
    } catch (error) {
      res.status(400).json({ error: "Failed to create exam" });
    }
  });

  app.get("/api/exams/:id/results", async (req, res) => {
    const results = await storage.getExamResults(req.params.id);
    res.json(results);
  });

  app.post("/api/exams/:id/results", async (req, res) => {
    try {
      const validatedData = insertExamResultSchema.parse({
        ...req.body,
        examId: req.params.id,
        gradedBy: req.session.userId,
      });
      
      const result = await storage.createExamResult(validatedData);
      res.json(result);
    } catch (error) {
      res.status(400).json({ error: "Failed to create exam result" });
    }
  });

  app.patch("/api/results/:id", async (req, res) => {
    try {
      const result = await storage.updateExamResult(req.params.id, {
        ...req.body,
        gradedBy: req.session.userId,
      });
      res.json(result);
    } catch (error) {
      res.status(400).json({ error: "Failed to update result" });
    }
  });

  // Fees
  app.get("/api/fees", async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    if (req.session.role === "admin") {
      const allFees = await storage.getAllFees();
      res.json(allFees);
    } else {
      res.status(403).json({ error: "Unauthorized" });
    }
  });

  // Announcements
  app.get("/api/announcements", async (req, res) => {
    const allAnnouncements = await storage.getAnnouncements();
    res.json(allAnnouncements);
  });

  app.post("/api/announcements", async (req, res) => {
    try {
      const validatedData = insertAnnouncementSchema.parse({
        ...req.body,
        createdBy: req.session.userId,
      });
      
      const announcement = await storage.createAnnouncement(validatedData);
      res.json(announcement);
    } catch (error) {
      res.status(400).json({ error: "Failed to create announcement" });
    }
  });

  // Events
  app.get("/api/events", async (req, res) => {
    const allEvents = await storage.getEvents();
    res.json(allEvents);
  });

  app.post("/api/events", async (req, res) => {
    try {
      const validatedData = insertEventSchema.parse({
        ...req.body,
        createdBy: req.session.userId,
      });
      
      const event = await storage.createEvent(validatedData);
      res.json(event);
    } catch (error) {
      res.status(400).json({ error: "Failed to create event" });
    }
  });

  // Admin Stats
  app.get("/api/admin/stats", async (req, res) => {
    if (!req.session.userId || req.session.role !== "admin") {
      return res.status(403).json({ error: "Unauthorized" });
    }

    const [allUsers, allStudents, allClasses, allFees] = await Promise.all([
      storage.getAllUsers(),
      storage.getAllStudents(),
      storage.getAllClasses(),
      storage.getAllFees(),
    ]);

    const totalFees = allFees.reduce((sum, f) => sum + f.amount, 0);
    const paidFees = allFees.reduce((sum, f) => sum + (f.paid ?? 0), 0);
    const pendingFees = totalFees - paidFees;

    res.json({
      totalStudents: allStudents.length,
      totalTeachers: allUsers.filter(u => u.role === "teacher").length,
      totalParents: allUsers.filter(u => u.role === "parent").length,
      totalClasses: allClasses.length,
      feeStats: {
        total: totalFees,
        collected: paidFees,
        pending: pendingFees,
        collectionRate: totalFees > 0 ? Math.round((paidFees / totalFees) * 100) : 0,
      }
    });
  });

  return httpServer;
}

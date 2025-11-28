import { 
  Users, 
  Calendar, 
  BookOpen, 
  DollarSign, 
  Clock, 
  CheckCircle, 
  XCircle,
  AlertCircle
} from "lucide-react";

export const MOCK_STUDENT = {
  id: "s1",
  name: "Alex Johnson",
  grade: "10th Grade",
  section: "A",
  attendance: 92,
  rollNo: 24,
  avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
};

export const MOCK_SCHEDULE = [
  { id: 1, time: "09:00 AM", subject: "Mathematics", room: "Room 101", teacher: "Mr. Anderson", status: "completed" },
  { id: 2, time: "10:00 AM", subject: "Physics", room: "Lab 2", teacher: "Ms. Curie", status: "ongoing" },
  { id: 3, time: "11:30 AM", subject: "English", room: "Room 104", teacher: "Mrs. Woolf", status: "upcoming" },
  { id: 4, time: "01:00 PM", subject: "History", room: "Room 108", teacher: "Mr. Hobsbawm", status: "upcoming" },
];

export const MOCK_ASSIGNMENTS = [
  { id: 1, subject: "Mathematics", title: "Algebra Worksheet 4", dueDate: "Today", status: "pending" },
  { id: 2, subject: "Physics", title: "Lab Report: Pendulum", dueDate: "Tomorrow", status: "pending" },
  { id: 3, subject: "English", title: "Essay: Macbeth", dueDate: "Nov 30", status: "submitted" },
];

export const MOCK_FEES = {
  total: 1200,
  paid: 800,
  pending: 400,
  nextDueDate: "Dec 05, 2025"
};

export const MOCK_TEACHER_CLASSES = [
  { id: 1, grade: "10th A", subject: "Math", time: "09:00 AM", students: 32, attendanceTaken: true },
  { id: 2, grade: "9th B", subject: "Math", time: "10:30 AM", students: 28, attendanceTaken: false },
  { id: 3, grade: "10th C", subject: "Math", time: "01:00 PM", students: 30, attendanceTaken: false },
];

export const MOCK_NOTIFICATIONS = [
  { id: 1, title: "School Closed", message: "School will remain closed tomorrow due to heavy rain.", time: "2h ago", type: "alert" },
  { id: 2, title: "Fee Reminder", message: "Tuition fee for December is due next week.", time: "5h ago", type: "info" },
  { id: 3, title: "New Assignment", message: "Physics assignment added by Ms. Curie.", time: "1d ago", type: "academic" },
];
import { Response } from 'express';
import { Attendance, Student } from '../../models/index.js';
import { AuthRequest } from '../../middleware/auth.js';

export const markAttendance = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { studentId, classId, date, status, remarks } = req.body;

    const attendance = await Attendance.findOneAndUpdate(
      { studentId, classId, date },
      {
        studentId,
        classId,
        date,
        status,
        remarks,
        markedBy: req.user?.id,
      },
      { upsert: true, new: true }
    );

    res.json({ attendance });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getAttendance = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { studentId, classId, startDate, endDate } = req.query;

    const query: any = {};
    if (studentId) query.studentId = studentId;
    if (classId) query.classId = classId;
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate as string);
      if (endDate) query.date.$lte = new Date(endDate as string);
    }

    const attendance = await Attendance.find(query).sort({ date: -1 });
    res.json({ attendance });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getAttendanceReports = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { studentId, startDate, endDate } = req.query;

    const query: any = { studentId };
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate as string);
      if (endDate) query.date.$lte = new Date(endDate as string);
    }

    const attendance = await Attendance.find(query);
    
    const total = attendance.length;
    const present = attendance.filter(a => a.status === 'present').length;
    const absent = attendance.filter(a => a.status === 'absent').length;
    const late = attendance.filter(a => a.status === 'late').length;
    const percentage = total > 0 ? ((present / total) * 100).toFixed(2) : 0;

    res.json({
      total,
      present,
      absent,
      late,
      percentage: parseFloat(percentage),
      records: attendance,
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};


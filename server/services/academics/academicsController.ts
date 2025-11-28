import { Response } from 'express';
import { Timetable, LessonPlan, Assignment, AssignmentSubmission, Class } from '../../models/index.js';
import { AuthRequest } from '../../middleware/auth.js';

export const getTimetable = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { classId } = req.params;
    const timetable = await Timetable.find({ classId }).sort({ day: 1, order: 1 });
    res.json({ timetable });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const updateTimetable = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { classId } = req.params;
    const { timetable } = req.body;

    // Delete existing timetable
    await Timetable.deleteMany({ classId });

    // Create new timetable entries
    const newTimetable = await Timetable.insertMany(
      timetable.map((item: any) => ({ ...item, classId }))
    );

    res.json({ timetable: newTimetable });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getLessonPlans = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { classId } = req.params;
    const lessonPlans = await LessonPlan.find({ classId }).sort({ plannedDate: -1 });
    res.json({ lessonPlans });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const createLessonPlan = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const lessonPlan = await LessonPlan.create({
      ...req.body,
      teacherId: req.user?.id,
    });
    res.status(201).json({ lessonPlan });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getAssignments = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { classId } = req.query;
    const query: any = {};
    if (classId) query.classId = classId;
    
    const assignments = await Assignment.find(query).sort({ dueDate: 1 });
    res.json({ assignments });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const createAssignment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const assignment = await Assignment.create({
      ...req.body,
      teacherId: req.user?.id,
    });
    res.status(201).json({ assignment });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const submitAssignment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { assignmentId } = req.params;
    const submission = await AssignmentSubmission.create({
      assignmentId,
      studentId: req.body.studentId,
      status: 'submitted',
      attachments: req.body.attachments,
    });
    res.status(201).json({ submission });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};


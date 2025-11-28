import { Response } from 'express';
import { Exam, ExamResult, Student } from '../../models/index.js';
import { AuthRequest } from '../../middleware/auth.js';

// Grade calculation function
const calculateGrade = (percentage: number): string => {
  if (percentage >= 91) return 'A1';
  if (percentage >= 81) return 'A2';
  if (percentage >= 71) return 'B1';
  if (percentage >= 61) return 'B2';
  if (percentage >= 51) return 'C1';
  if (percentage >= 41) return 'C2';
  if (percentage >= 33) return 'D';
  return 'E';
};

export const createExam = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const exam = await Exam.create({
      ...req.body,
      createdBy: req.user?.id,
    });
    res.status(201).json({ exam });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getExams = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { classId, type } = req.query;
    const query: any = {};
    if (classId) query.classId = classId;
    if (type) query.type = type;

    const exams = await Exam.find(query).sort({ date: -1 });
    res.json({ exams });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const enterMarks = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { examId } = req.params;
    const { studentId, theoryMarks, practicalMarks } = req.body;

    const exam = await Exam.findById(examId);
    if (!exam) {
      res.status(404).json({ message: 'Exam not found' });
      return;
    }

    const totalMarks = (theoryMarks || 0) + (practicalMarks || 0);
    const percentage = (totalMarks / exam.maxMarks) * 100;
    const grade = calculateGrade(percentage);

    const result = await ExamResult.findOneAndUpdate(
      { examId, studentId },
      {
        examId,
        studentId,
        theoryMarks,
        practicalMarks,
        totalMarks,
        grade,
        gradedBy: req.user?.id,
      },
      { upsert: true, new: true }
    );

    res.json({ result });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getExamResults = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { examId } = req.params;
    const results = await ExamResult.find({ examId })
      .populate('studentId', 'name rollNo')
      .sort({ totalMarks: -1 });

    // Calculate ranks
    let rank = 1;
    for (let i = 0; i < results.length; i++) {
      if (i > 0 && results[i].totalMarks < results[i - 1].totalMarks) {
        rank = i + 1;
      }
      results[i].rank = rank;
      await results[i].save();
    }

    res.json({ results });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getPerformanceAnalytics = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { examId } = req.params;
    const results = await ExamResult.find({ examId });

    const gradeDistribution = {
      A1: results.filter(r => r.grade === 'A1').length,
      A2: results.filter(r => r.grade === 'A2').length,
      B1: results.filter(r => r.grade === 'B1').length,
      B2: results.filter(r => r.grade === 'B2').length,
      C1: results.filter(r => r.grade === 'C1').length,
      C2: results.filter(r => r.grade === 'C2').length,
      D: results.filter(r => r.grade === 'D').length,
      E: results.filter(r => r.grade === 'E').length,
    };

    const average = results.reduce((sum, r) => sum + r.totalMarks, 0) / results.length;
    const highest = Math.max(...results.map(r => r.totalMarks));
    const lowest = Math.min(...results.map(r => r.totalMarks));

    res.json({
      gradeDistribution,
      average: average.toFixed(2),
      highest,
      lowest,
      totalStudents: results.length,
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};


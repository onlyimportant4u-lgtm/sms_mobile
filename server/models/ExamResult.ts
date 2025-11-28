import mongoose, { Schema, Document } from 'mongoose';

export interface IExamResult extends Document {
  examId: mongoose.Types.ObjectId;
  studentId: mongoose.Types.ObjectId;
  theoryMarks?: number;
  practicalMarks?: number;
  totalMarks: number;
  grade: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' | 'D' | 'E';
  rank?: number;
  remarks?: string;
  gradedBy: mongoose.Types.ObjectId;
  gradedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const ExamResultSchema = new Schema<IExamResult>(
  {
    examId: { type: Schema.Types.ObjectId, ref: 'Exam', required: true },
    studentId: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
    theoryMarks: { type: Number },
    practicalMarks: { type: Number },
    totalMarks: { type: Number, required: true },
    grade: { type: String, enum: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'D', 'E'], required: true },
    rank: { type: Number },
    remarks: { type: String },
    gradedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    gradedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// Index for efficient queries
ExamResultSchema.index({ examId: 1, studentId: 1 }, { unique: true });

export const ExamResult = mongoose.model<IExamResult>('ExamResult', ExamResultSchema);


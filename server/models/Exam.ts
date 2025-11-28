import mongoose, { Schema, Document } from 'mongoose';

export interface IExam extends Document {
  name: string;
  type: 'quarterly' | 'half_yearly' | 'annual' | 'unit_test';
  subject: string;
  classId: mongoose.Types.ObjectId;
  date: Date;
  startTime: string;
  endTime: string;
  maxMarks: number;
  passingMarks: number;
  theoryMarks?: number;
  practicalMarks?: number;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ExamSchema = new Schema<IExam>(
  {
    name: { type: String, required: true },
    type: { type: String, enum: ['quarterly', 'half_yearly', 'annual', 'unit_test'], required: true },
    subject: { type: String, required: true },
    classId: { type: Schema.Types.ObjectId, ref: 'Class', required: true },
    date: { type: Date, required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    maxMarks: { type: Number, required: true, default: 100 },
    passingMarks: { type: Number, required: true, default: 35 },
    theoryMarks: { type: Number },
    practicalMarks: { type: Number },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

export const Exam = mongoose.model<IExam>('Exam', ExamSchema);


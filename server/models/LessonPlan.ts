import mongoose, { Schema, Document } from 'mongoose';

export interface ILessonPlan extends Document {
  teacherId: mongoose.Types.ObjectId;
  classId: mongoose.Types.ObjectId;
  subject: string;
  topic: string;
  description?: string;
  completionPercentage: number; // 0-100
  plannedDate: Date;
  completedDate?: Date;
  resources?: string[]; // URLs or file paths
  createdAt: Date;
  updatedAt: Date;
}

const LessonPlanSchema = new Schema<ILessonPlan>(
  {
    teacherId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    classId: { type: Schema.Types.ObjectId, ref: 'Class', required: true },
    subject: { type: String, required: true },
    topic: { type: String, required: true },
    description: { type: String },
    completionPercentage: { type: Number, default: 0, min: 0, max: 100 },
    plannedDate: { type: Date, required: true },
    completedDate: { type: Date },
    resources: [{ type: String }],
  },
  { timestamps: true }
);

export const LessonPlan = mongoose.model<ILessonPlan>('LessonPlan', LessonPlanSchema);


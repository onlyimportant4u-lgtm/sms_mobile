import mongoose, { Schema, Document } from 'mongoose';

export interface ITimetable extends Document {
  classId: mongoose.Types.ObjectId;
  day: string; // Monday, Tuesday, etc.
  startTime: string;
  endTime: string;
  subject: string;
  teacherId: mongoose.Types.ObjectId;
  room?: string;
  order: number; // For drag-and-drop ordering
  createdAt: Date;
  updatedAt: Date;
}

const TimetableSchema = new Schema<ITimetable>(
  {
    classId: { type: Schema.Types.ObjectId, ref: 'Class', required: true },
    day: { type: String, required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    subject: { type: String, required: true },
    teacherId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    room: { type: String },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Timetable = mongoose.model<ITimetable>('Timetable', TimetableSchema);


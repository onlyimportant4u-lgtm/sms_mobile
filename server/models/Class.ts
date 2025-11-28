import mongoose, { Schema, Document } from 'mongoose';

export interface IClass extends Document {
  teacherId: mongoose.Types.ObjectId;
  name: string;
  subject: string;
  grade: string;
  section: string;
  room?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ClassSchema = new Schema<IClass>(
  {
    teacherId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    subject: { type: String, required: true },
    grade: { type: String, required: true },
    section: { type: String, required: true },
    room: { type: String },
  },
  { timestamps: true }
);

export const Class = mongoose.model<IClass>('Class', ClassSchema);


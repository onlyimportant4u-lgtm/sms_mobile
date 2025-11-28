import mongoose, { Schema, Document } from 'mongoose';

export interface IStudent extends Document {
  parentId: mongoose.Types.ObjectId;
  name: string;
  grade: string;
  section: string;
  rollNo: number;
  avatar?: string;
  dateOfBirth?: Date;
  bloodGroup?: string;
  admissionDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

const StudentSchema = new Schema<IStudent>(
  {
    parentId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    grade: { type: String, required: true },
    section: { type: String, required: true },
    rollNo: { type: Number, required: true },
    avatar: { type: String },
    dateOfBirth: { type: Date },
    bloodGroup: { type: String },
    admissionDate: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export const Student = mongoose.model<IStudent>('Student', StudentSchema);


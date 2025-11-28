import mongoose, { Schema, Document } from 'mongoose';

export interface IEvent extends Document {
  title: string;
  description?: string;
  date: Date;
  startTime?: string;
  endTime?: string;
  type: 'holiday' | 'exam' | 'event' | 'meeting';
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const EventSchema = new Schema<IEvent>(
  {
    title: { type: String, required: true },
    description: { type: String },
    date: { type: Date, required: true },
    startTime: { type: String },
    endTime: { type: String },
    type: { type: String, enum: ['holiday', 'exam', 'event', 'meeting'], required: true },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

export const Event = mongoose.model<IEvent>('Event', EventSchema);


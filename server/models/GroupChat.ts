import mongoose, { Schema, Document } from 'mongoose';

export interface IGroupChat extends Document {
  name: string;
  description?: string;
  classId?: mongoose.Types.ObjectId;
  members: mongoose.Types.ObjectId[];
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const GroupChatSchema = new Schema<IGroupChat>(
  {
    name: { type: String, required: true },
    description: { type: String },
    classId: { type: Schema.Types.ObjectId, ref: 'Class' },
    members: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

export const GroupChat = mongoose.model<IGroupChat>('GroupChat', GroupChatSchema);


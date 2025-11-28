import mongoose, { Schema, Document } from 'mongoose';

export interface IMessage extends Document {
  senderId: mongoose.Types.ObjectId;
  receiverId: mongoose.Types.ObjectId;
  text: string;
  read: boolean;
  groupId?: mongoose.Types.ObjectId; // For group chats
  attachments?: string[];
  createdAt: Date;
  updatedAt: Date;
}

const MessageSchema = new Schema<IMessage>(
  {
    senderId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    receiverId: { type: Schema.Types.ObjectId, ref: 'User' },
    text: { type: String, required: true },
    read: { type: Boolean, default: false },
    groupId: { type: Schema.Types.ObjectId, ref: 'GroupChat' },
    attachments: [{ type: String }],
  },
  { timestamps: true }
);

// Index for efficient queries
MessageSchema.index({ senderId: 1, receiverId: 1, createdAt: -1 });
MessageSchema.index({ groupId: 1, createdAt: -1 });

export const Message = mongoose.model<IMessage>('Message', MessageSchema);


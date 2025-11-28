import mongoose, { Schema, Document } from 'mongoose';

export interface IFee extends Document {
  studentId: mongoose.Types.ObjectId;
  amount: number;
  paid: number;
  dueDate: Date;
  status: 'pending' | 'paid' | 'overdue';
  term: string; // Q1, Q2, Q3, Q4
  description?: string;
  paymentHistory: Array<{
    amount: number;
    paidAt: Date;
    method: string;
    transactionId?: string;
  }>;
  createdAt: Date;
  updatedAt: Date;
}

const FeeSchema = new Schema<IFee>(
  {
    studentId: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
    amount: { type: Number, required: true },
    paid: { type: Number, default: 0 },
    dueDate: { type: Date, required: true },
    status: { type: String, enum: ['pending', 'paid', 'overdue'], default: 'pending' },
    term: { type: String },
    description: { type: String },
    paymentHistory: [{
      amount: { type: Number, required: true },
      paidAt: { type: Date, default: Date.now },
      method: { type: String, required: true },
      transactionId: { type: String },
    }],
  },
  { timestamps: true }
);

export const Fee = mongoose.model<IFee>('Fee', FeeSchema);


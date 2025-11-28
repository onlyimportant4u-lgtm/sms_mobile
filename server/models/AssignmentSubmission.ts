import mongoose, { Schema, Document } from 'mongoose';

export interface IAssignmentSubmission extends Document {
  assignmentId: mongoose.Types.ObjectId;
  studentId: mongoose.Types.ObjectId;
  submittedAt: Date;
  status: 'pending' | 'submitted' | 'graded';
  marksObtained?: number;
  feedback?: string;
  attachments?: string[];
  createdAt: Date;
  updatedAt: Date;
}

const AssignmentSubmissionSchema = new Schema<IAssignmentSubmission>(
  {
    assignmentId: { type: Schema.Types.ObjectId, ref: 'Assignment', required: true },
    studentId: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
    submittedAt: { type: Date, default: Date.now },
    status: { type: String, enum: ['pending', 'submitted', 'graded'], default: 'pending' },
    marksObtained: { type: Number },
    feedback: { type: String },
    attachments: [{ type: String }],
  },
  { timestamps: true }
);

export const AssignmentSubmission = mongoose.model<IAssignmentSubmission>('AssignmentSubmission', AssignmentSubmissionSchema);


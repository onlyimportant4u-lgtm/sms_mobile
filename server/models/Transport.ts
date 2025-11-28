import mongoose, { Schema, Document } from 'mongoose';

export interface ITransport extends Document {
  studentId: mongoose.Types.ObjectId;
  busNumber: string;
  routeName: string;
  pickupTime: string;
  dropTime: string;
  pickupLocation: string;
  dropLocation: string;
  driverName?: string;
  driverPhone?: string;
  currentLocation?: {
    latitude: number;
    longitude: number;
    updatedAt: Date;
  };
  createdAt: Date;
  updatedAt: Date;
}

const TransportSchema = new Schema<ITransport>(
  {
    studentId: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
    busNumber: { type: String, required: true },
    routeName: { type: String, required: true },
    pickupTime: { type: String, required: true },
    dropTime: { type: String, required: true },
    pickupLocation: { type: String, required: true },
    dropLocation: { type: String, required: true },
    driverName: { type: String },
    driverPhone: { type: String },
    currentLocation: {
      latitude: { type: Number },
      longitude: { type: Number },
      updatedAt: { type: Date },
    },
  },
  { timestamps: true }
);

export const Transport = mongoose.model<ITransport>('Transport', TransportSchema);


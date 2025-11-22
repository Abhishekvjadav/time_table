import mongoose, { Schema, Document } from 'mongoose';

export interface IFaculty extends Document {
  name: string;
  email: string;
  department: string;
  specialization: string;
  availableHours: string[];
  createdAt: Date;
  updatedAt: Date;
}

const facultySchema = new Schema<IFaculty>(
  {
    name: {
      type: String,
      required: [true, 'Faculty name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Faculty email is required'],
      unique: true,
      lowercase: true,
    },
    department: {
      type: String,
      required: [true, 'Department is required'],
    },
    specialization: {
      type: String,
      required: true,
    },
    availableHours: [
      {
        type: String,
        enum: ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'],
      },
    ],
  },
  { timestamps: true }
);

export const Faculty = mongoose.model<IFaculty>('Faculty', facultySchema);

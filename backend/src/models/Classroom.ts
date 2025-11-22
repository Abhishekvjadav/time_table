import mongoose, { Schema, Document } from 'mongoose';

export interface IClassroom extends Document {
  roomNumber: string;
  capacity: number;
  building: string;
  facilities: string[];
  available: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const classroomSchema = new Schema<IClassroom>(
  {
    roomNumber: {
      type: String,
      required: [true, 'Room number is required'],
      unique: true,
    },
    capacity: {
      type: Number,
      required: [true, 'Capacity is required'],
      min: 1,
    },
    building: {
      type: String,
      required: [true, 'Building is required'],
    },
    facilities: [String],
    available: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export const Classroom = mongoose.model<IClassroom>('Classroom', classroomSchema);

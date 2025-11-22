import mongoose, { Schema, Document } from 'mongoose';

export interface ISubject extends Document {
  code: string;
  name: string;
  credits: number;
  department: string;
  hoursPerWeek: number;
  createdAt: Date;
  updatedAt: Date;
}

const subjectSchema = new Schema<ISubject>(
  {
    code: {
      type: String,
      required: [true, 'Subject code is required'],
      unique: true,
    },
    name: {
      type: String,
      required: [true, 'Subject name is required'],
    },
    credits: {
      type: Number,
      required: [true, 'Credits are required'],
      min: 1,
    },
    department: {
      type: String,
      required: [true, 'Department is required'],
    },
    hoursPerWeek: {
      type: Number,
      required: [true, 'Hours per week is required'],
      min: 1,
    },
  },
  { timestamps: true }
);

export const Subject = mongoose.model<ISubject>('Subject', subjectSchema);

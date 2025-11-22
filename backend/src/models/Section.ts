import mongoose, { Schema, Document } from 'mongoose';

export interface ISection extends Document {
  sectionCode: string;
  program: string;
  semester: number;
  totalStudents: number;
  createdAt: Date;
  updatedAt: Date;
}

const sectionSchema = new Schema<ISection>(
  {
    sectionCode: {
      type: String,
      required: [true, 'Section code is required'],
      unique: true,
    },
    program: {
      type: String,
      required: [true, 'Program is required'],
    },
    semester: {
      type: Number,
      required: [true, 'Semester is required'],
      min: 1,
      max: 8,
    },
    totalStudents: {
      type: Number,
      required: [true, 'Total students is required'],
      min: 1,
    },
  },
  { timestamps: true }
);

export const Section = mongoose.model<ISection>('Section', sectionSchema);

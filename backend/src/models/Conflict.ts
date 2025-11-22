import mongoose, { Schema, Document } from 'mongoose';

export interface IConflict extends Document {
  timetable: mongoose.Types.ObjectId;
  type: 'faculty' | 'classroom' | 'section';
  severity: 'low' | 'medium' | 'high';
  description: string;
  affectedEntities: string[];
  resolved: boolean;
  resolution?: string;
  createdAt: Date;
  updatedAt: Date;
}

const conflictSchema = new Schema<IConflict>(
  {
    timetable: {
      type: Schema.Types.ObjectId,
      ref: 'Timetable',
      required: true,
    },
    type: {
      type: String,
      enum: ['faculty', 'classroom', 'section'],
      required: true,
    },
    severity: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium',
    },
    description: {
      type: String,
      required: true,
    },
    affectedEntities: [String],
    resolved: {
      type: Boolean,
      default: false,
    },
    resolution: String,
  },
  { timestamps: true }
);

export const Conflict = mongoose.model<IConflict>('Conflict', conflictSchema);

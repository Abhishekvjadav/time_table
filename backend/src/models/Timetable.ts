import mongoose, { Schema, Document } from 'mongoose';

export interface IScheduleEntry extends Document {
  day: string;
  startTime: string;
  endTime: string;
  faculty: mongoose.Types.ObjectId;
  subject: mongoose.Types.ObjectId;
  classroom: mongoose.Types.ObjectId;
  section: mongoose.Types.ObjectId;
}

export interface ITimetable extends Document {
  name: string;
  semester: number;
  academicYear: string;
  status: 'draft' | 'published' | 'archived';
  scheduleEntries: IScheduleEntry[];
  generatedAt: Date;
  generatedBy: string;
  createdAt: Date;
  updatedAt: Date;
}

const scheduleEntrySchema = new Schema<IScheduleEntry>({
  day: {
    type: String,
    required: true,
    enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  },
  startTime: {
    type: String,
    required: true,
  },
  endTime: {
    type: String,
    required: true,
  },
  faculty: {
    type: Schema.Types.ObjectId,
    ref: 'Faculty',
    required: true,
  },
  subject: {
    type: Schema.Types.ObjectId,
    ref: 'Subject',
    required: true,
  },
  classroom: {
    type: Schema.Types.ObjectId,
    ref: 'Classroom',
    required: true,
  },
  section: {
    type: Schema.Types.ObjectId,
    ref: 'Section',
    required: true,
  },
});

const timetableSchema = new Schema<ITimetable>(
  {
    name: {
      type: String,
      required: [true, 'Timetable name is required'],
    },
    semester: {
      type: Number,
      required: [true, 'Semester is required'],
      min: 1,
      max: 8,
    },
    academicYear: {
      type: String,
      required: [true, 'Academic year is required'],
    },
    status: {
      type: String,
      enum: ['draft', 'published', 'archived'],
      default: 'draft',
    },
    scheduleEntries: [scheduleEntrySchema],
    generatedAt: Date,
    generatedBy: String,
  },
  { timestamps: true }
);

export const Timetable = mongoose.model<ITimetable>('Timetable', timetableSchema);

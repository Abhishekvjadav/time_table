"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

type TimetableEntry = {
  day: string;
  [key: string]: string;
};

type TimetableProps = {
  data: TimetableEntry[];
  timeSlots: string[];
};

const getSubjectColor = (subject: string) => {
    if (subject.toLowerCase().includes("lab")) {
        return "bg-purple-100 dark:bg-purple-900/50 border-purple-300 dark:border-purple-700 text-purple-800 dark:text-purple-200";
    }
    if (["Lunch", "Sports", "Library", "Mentoring"].includes(subject)) {
        return "bg-gray-100 dark:bg-gray-800/80 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300";
    }
    const colors = [
        "bg-blue-100 dark:bg-blue-900/50 border-blue-300 dark:border-blue-700 text-blue-800 dark:text-blue-200",
        "bg-green-100 dark:bg-green-900/50 border-green-300 dark:border-green-700 text-green-800 dark:text-green-200",
        "bg-yellow-100 dark:bg-yellow-900/50 border-yellow-300 dark:border-yellow-700 text-yellow-800 dark:text-yellow-200",
        "bg-red-100 dark:bg-red-900/50 border-red-300 dark:border-red-700 text-red-800 dark:text-red-200",
        "bg-indigo-100 dark:bg-indigo-900/50 border-indigo-300 dark:border-indigo-700 text-indigo-800 dark:text-indigo-200",
        "bg-pink-100 dark:bg-pink-900/50 border-pink-300 dark:border-pink-700 text-pink-800 dark:text-pink-200",
    ];
    // Simple hash to get a consistent color for a subject
    const hash = subject.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return colors[hash % colors.length];
};

export default function TimetableView({ data, timeSlots }: TimetableProps) {
  if (!data || data.length === 0) {
    return <p>No timetable data available for this section.</p>;
  }

  return (
    <div className="rounded-lg border overflow-hidden">
        <Table>
            <TableHeader>
                <TableRow className="bg-muted/50">
                <TableHead className="w-[100px] font-bold">Day</TableHead>
                {timeSlots.map((slot) => (
                    <TableHead key={slot} className="font-semibold text-center">{slot}</TableHead>
                ))}
                </TableRow>
            </TableHeader>
            <TableBody>
                {data.map((row) => (
                <TableRow key={row.day}>
                    <TableCell className="font-medium">{row.day}</TableCell>
                    {timeSlots.map((slot) => (
                    <TableCell key={slot} className="p-1 text-center">
                        {row[slot] && (
                             <Badge 
                                variant="outline"
                                className={`font-semibold text-xs whitespace-nowrap p-2 justify-center w-full h-12 flex items-center border-dashed ${getSubjectColor(row[slot])}`}
                            >
                                {row[slot]}
                            </Badge>
                        )}
                    </TableCell>
                    ))}
                </TableRow>
                ))}
            </TableBody>
        </Table>
    </div>
  );
}

export const statsData = [
    { title: "Total Faculty", value: "25", change: "+5 from last semester" },
    { title: "Total Classes", value: "150", change: "+10 from last semester" },
    { title: "Classrooms", value: "30", change: "2 new rooms added" },
    { title: "Generated Timetables", value: "8", change: "" },
];

export const timetableData = {
    "CSE-3A": [
        { day: "Monday", "9:00-10:00": "Maths", "10:00-11:00": "DS", "11:00-12:00": "DBMS", "12:00-1:00": "Lunch", "1:00-2:00": "OS", "2:00-3:00": "OS Lab", "3:00-4:00": "OS Lab" },
        { day: "Tuesday", "9:00-10:00": "DS", "10:00-11:00": "Maths", "11:00-12:00": "DBMS", "12:00-1:00": "Lunch", "1:00-2:00": "CN", "2:00-3:00": "DBMS Lab", "3:00-4:00": "DBMS Lab" },
        { day: "Wednesday", "9:00-10:00": "OS", "10:00-11:00": "Maths", "11:00-12:00": "DS", "12:00-1:00": "Lunch", "1:00-2:00": "DBMS", "2:00-3:00": "Library", "3:00-4:00": "Sports" },
        { day: "Thursday", "9:00-10:00": "DBMS", "10:00-11:00": "DS", "11:00-12:00": "Maths", "12:00-1:00": "Lunch", "1:00-2:00": "OS", "2:00-3:00": "CN", "3:00-4:00": "Mentoring" },
        { day: "Friday", "9:00-10:00": "CN", "10:00-11:00": "OS", "11:00-12:00": "DS", "12:00-1:00": "Lunch", "1:00-2:00": "Maths", "2:00-3:00": "DS Lab", "3:00-4:00": "DS Lab" },
    ],
    // Could add more sections like "CSE-3B", "ECE-2A" etc.
};

export const timeSlots = ["9:00-10:00", "10:00-11:00", "11:00-12:00", "12:00-1:00", "1:00-2:00", "2:00-3:00", "3:00-4:00"];

export const conflictsData = [
    {
      id: "C001",
      description: "Faculty 'Dr. Smith' is assigned to 'Maths' for 'CSE-3A' and 'Physics' for 'ECE-2A' on Monday at 10:00 AM.",
      status: "Unresolved",
    },
    {
      id: "C002",
      description: "Classroom 'CR-101' is booked for 'DS Lab' for 'CSE-3A' and 'Digital Electronics' for 'ECE-2A' on Tuesday at 2:00 PM.",
      status: "Unresolved",
    }
];

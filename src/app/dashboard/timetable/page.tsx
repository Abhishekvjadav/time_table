import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileDown } from "lucide-react";

import TimetableView from "@/components/dashboard/timetable-view";
import ConflictResolver from "@/components/dashboard/conflict-resolver";
import { timetableData, timeSlots, conflictsData } from "@/lib/data";

export default function TimetablePage() {
    return (
        <div className="container mx-auto py-4">
            <div className="flex justify-between items-center mb-6">
                <h1 className="font-headline text-3xl font-bold">Generated Timetable</h1>
                <div className="flex gap-2">
                    <Button variant="outline">
                        <FileDown className="mr-2 h-4 w-4" />
                        Export PDF
                    </Button>
                    <Button variant="outline">
                        <FileDown className="mr-2 h-4 w-4" />
                        Export Excel
                    </Button>
                </div>
            </div>
            <p className="text-muted-foreground mb-8">
                Review the generated timetable. You can switch between different views and resolve any detected conflicts.
            </p>

            <Tabs defaultValue="section" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="section">Section View</TabsTrigger>
                    <TabsTrigger value="faculty">Faculty View</TabsTrigger>
                    <TabsTrigger value="room">Room View</TabsTrigger>
                </TabsList>
                <TabsContent value="section">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Section: CSE-3A</CardTitle>
                            <CardDescription>Timetable for Computer Science & Engineering, 3rd Semester, Section A.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <TimetableView data={timetableData["CSE-3A"]} timeSlots={timeSlots} />
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="faculty">
                     <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Faculty View</CardTitle>
                            <CardDescription>Workload and schedule for each faculty member.</CardDescription>
                        </CardHeader>
                        <CardContent>
                           <p className="text-muted-foreground text-center py-10">Faculty view is under development.</p>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="room">
                     <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Room View</CardTitle>
                            <CardDescription>Allocation and schedule for each classroom and lab.</CardDescription>
                        </CardHeader>
                        <CardContent>
                           <p className="text-muted-foreground text-center py-10">Room view is under development.</p>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>

            <div className="mt-8">
                <h2 className="font-headline text-2xl font-bold mb-4">Conflict Resolution Center</h2>
                <div className="grid gap-4 md:grid-cols-2">
                    {conflictsData.map(conflict => (
                        <ConflictResolver key={conflict.id} conflict={conflict} />
                    ))}
                </div>
            </div>
        </div>
    );
}

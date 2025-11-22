import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

export default function InputPage() {
    return (
        <div className="container mx-auto py-4">
            <div className="flex justify-between items-center mb-6">
                <h1 className="font-headline text-3xl font-bold">Data Input &amp; Configuration</h1>
                <Button className="bg-accent hover:bg-accent/80">Generate Timetable</Button>
            </div>
            <p className="text-muted-foreground mb-8">
                Provide the necessary information to generate an optimized timetable.
            </p>

            <Tabs defaultValue="general" className="w-full">
                <TabsList className="grid w-full grid-cols-5">
                    <TabsTrigger value="general">General</TabsTrigger>
                    <TabsTrigger value="faculty">Faculty</TabsTrigger>
                    <TabsTrigger value="subjects">Subjects</TabsTrigger>
                    <TabsTrigger value="classrooms">Classrooms</TabsTrigger>
                    <TabsTrigger value="sections">Sections</TabsTrigger>
                </TabsList>
                <TabsContent value="general">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">General Settings</CardTitle>
                            <CardDescription>Define the basic structure of your academic week.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="working-days">Working Days per Week</Label>
                                    <Input id="working-days" type="number" defaultValue="5" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="periods-day">Periods per Day</Label>
                                    <Input id="periods-day" type="number" defaultValue="7" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="constraints">Special Constraints</Label>
                                <Textarea id="constraints" placeholder="e.g., No labs in the first period, specific faculty availability..." />
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="faculty">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Faculty Management</CardTitle>
                            <CardDescription>Add and manage faculty details.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="faculty-name">Faculty Name</Label>
                                <Input id="faculty-name" placeholder="Dr. John Doe" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="faculty-subjects">Subjects Taught</Label>
                                <Input id="faculty-subjects" placeholder="Mathematics, Physics (comma-separated)" />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="faculty-availability">Availability</Label>
                                <Input id="faculty-availability" placeholder="e.g., Mon-Fri, 9am-5pm except Wed afternoon" />
                            </div>
                            <Button>Add Faculty</Button>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="subjects">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Subject Management</CardTitle>
                            <CardDescription>Define all subjects and their requirements.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <div className="space-y-2">
                                <Label htmlFor="subject-name">Subject Name</Label>
                                <Input id="subject-name" placeholder="Data Structures" />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="subject-code">Subject Code</Label>
                                <Input id="subject-code" placeholder="CS-301" />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="lab-required">Lab Requirement</Label>
                                <Select>
                                    <SelectTrigger id="lab-required">
                                        <SelectValue placeholder="Select requirement" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="yes">Yes</SelectItem>
                                        <SelectItem value="no">No</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <Button>Add Subject</Button>
                        </CardContent>
                    </Card>
                </TabsContent>
                 <TabsContent value="classrooms">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Classroom & Lab Management</CardTitle>
                            <CardDescription>Manage your physical spaces.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="room-number">Room Number / Name</Label>
                                <Input id="room-number" placeholder="CR-101 or Physics Lab" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="room-capacity">Capacity</Label>
                                <Input id="room-capacity" type="number" placeholder="60" />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="room-type">Room Type</Label>
                                <Select>
                                    <SelectTrigger id="room-type">
                                        <SelectValue placeholder="Select type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="lecture">Lecture Hall</SelectItem>
                                        <SelectItem value="lab">Laboratory</SelectItem>
                                        <SelectItem value="seminar">Seminar Hall</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <Button>Add Classroom</Button>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="sections">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Section Management</CardTitle>
                            <CardDescription>Define departments, semesters, and sections.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="department">Department</Label>
                                <Input id="department" placeholder="Computer Science & Engineering" />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="semester">Semester</Label>
                                    <Input id="semester" type="number" placeholder="3" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="section-name">Section</Label>
                                    <Input id="section-name" placeholder="A" />
                                </div>
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="student-strength">Student Strength</Label>
                                <Input id="student-strength" type="number" placeholder="55" />
                            </div>
                            <Button>Add Section</Button>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}

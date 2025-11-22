import {
    Activity,
    ArrowUpRight,
    Users,
    BookOpen,
    Building2,
    Palette
} from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { statsData } from "@/lib/data";

const icons = [Users, BookOpen, Building2, Palette];

export default function Dashboard() {
    return (
        <div className="flex flex-1 flex-col gap-4 md:gap-8">
            <div className="flex items-center">
                <h1 className="font-headline text-lg font-semibold md:text-2xl">
                    Welcome, Admin!
                </h1>
            </div>
            <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
                {statsData.map((stat, index) => {
                    const Icon = icons[index % icons.length];
                    return (
                        <Card key={stat.title}>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">
                                    {stat.title}
                                </CardTitle>
                                <Icon className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{stat.value}</div>
                                {stat.change && (
                                    <p className="text-xs text-muted-foreground">
                                        {stat.change}
                                    </p>
                                )}
                            </CardContent>
                        </Card>
                    );
                })}
            </div>
            <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
                <Card className="xl:col-span-2">
                    <CardHeader className="flex flex-row items-center">
                        <div className="grid gap-2">
                            <CardTitle className="font-headline">Getting Started</CardTitle>
                            <CardDescription>
                                Ready to create a new timetable? Here are your next steps.
                            </CardDescription>
                        </div>
                        <Button asChild size="sm" className="ml-auto gap-1 bg-accent hover:bg-accent/80">
                            <Link href="/dashboard/input">
                                Generate New
                                <ArrowUpRight className="h-4 w-4" />
                            </Link>
                        </Button>
                    </CardHeader>
                    <CardContent className="grid gap-4 sm:grid-cols-2">
                        <div className="flex flex-col items-start gap-2 rounded-lg border p-4">
                            <div className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                    <span className="font-bold">1</span>
                                </div>
                                <h3 className="font-semibold">Input Your Data</h3>
                            </div>
                            <p className="text-sm text-muted-foreground">
                                Start by providing all necessary details: faculty, subjects, rooms, and constraints.
                            </p>
                            <Button asChild variant="outline" size="sm">
                                <Link href="/dashboard/input">Go to Input Form</Link>
                            </Button>
                        </div>
                        <div className="flex flex-col items-start gap-2 rounded-lg border p-4">
                            <div className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                    <span className="font-bold">2</span>
                                </div>
                                <h3 className="font-semibold">Generate & Review</h3>
                            </div>
                            <p className="text-sm text-muted-foreground">
                                Let our AI generate the optimal schedule. View, resolve conflicts, and finalize.
                            </p>
                            <Button asChild variant="outline" size="sm">
                                <Link href="/dashboard/timetable">View Timetables</Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

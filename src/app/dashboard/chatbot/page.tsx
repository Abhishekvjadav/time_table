import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChatLayout } from "@/components/chatbot/chat-layout";

export default function ChatbotPage() {
    return (
        <>
            <div className="flex justify-between items-center mb-6">
                <h1 className="font-headline text-3xl font-bold">AI Chatbot Assistance</h1>
            </div>
            <p className="text-muted-foreground mb-8">
                Ask me anything  this one about the timetable. For example: "Show me the schedule for CSE-3A on Monday" or "Is Dr. Smith free on Tuesday at 11 AM?".
            </p>
            <Card className="h-[calc(100vh-250px)]">
                <ChatLayout />
            </Card>
        </>
    );
}

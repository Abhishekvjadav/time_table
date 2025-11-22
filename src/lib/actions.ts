"use server";

import { aiChatbotAssistance } from "@/ai/flows/ai-chatbot-assistance";
import { resolveSchedulingConflicts } from "@/ai/flows/resolve-scheduling-conflicts";
import { z } from "zod";
import { timetableData } from "./data";
import { redirect } from "next/navigation";

export async function generateTimetable() {
    // In a real application, this would trigger the complex generation logic.
    // Here, we'll just simulate a delay.
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log("Timetable generation process triggered.");
    redirect('/dashboard/timetable');
}


const conflictSchema = z.object({
    conflictDescription: z.string(),
});

export async function getConflictResolution(formData: FormData) {
    const validatedFields = conflictSchema.safeParse({
        conflictDescription: formData.get('conflictDescription'),
    });

    if (!validatedFields.success) {
        return {
            error: "Invalid input.",
            suggestion: null,
        };
    }

    try {
        const result = await resolveSchedulingConflicts(validatedFields.data);
        return {
            error: null,
            suggestion: result.resolutionSuggestion,
        };
    } catch (error) {
        console.error("Error resolving conflict:", error);
        return {
            error: "Failed to get AI resolution. Please try again.",
            suggestion: null,
        };
    }
}


const chatSchema = z.object({
    query: z.string(),
});

export async function getChatbotResponse(formData: FormData) {
    const validatedFields = chatSchema.safeParse({
        query: formData.get('query'),
    });

    if (!validatedFields.success) {
        return {
            error: "Invalid query.",
            response: null,
        };
    }

    try {
        const result = await aiChatbotAssistance({
            query: validatedFields.data.query,
            timetableData: JSON.stringify(timetableData),
        });
        return {
            error: null,
            response: result.response,
        };
    } catch (error) {
        console.error("Error getting chatbot response:", error);
        return {
            error: "AI is sleeping... Please try again later.",
            response: null,
        };
    }
}

"use client";

import { Bot, CircleUser, Send } from 'lucide-react';
import { useActionState, useFormStatus } from 'react-dom';
import { getChatbotResponse } from '@/lib/actions';
import { useEffect, useRef, useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from 'next/image';

type Message = {
    role: 'user' | 'bot';
    content: string;
};

const userAvatar = PlaceHolderImages.find(p => p.id === 'user-avatar');

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" size="icon" disabled={pending} aria-label="Send message">
            {pending ? (
                <div className="h-5 w-5 animate-spin rounded-full border-b-2 border-current"></div>
            ) : (
                <Send className="h-5 w-5" />
            )}
        </Button>
    );
}

export function ChatLayout() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [query, setQuery] = useState('');
    const [state, formAction, isPending] = useActionState(getChatbotResponse, null);
    const formRef = useRef<HTMLFormElement>(null);
    const scrollAreaRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (state?.response) {
            setMessages(prev => [...prev, { role: 'bot', content: state.response as string }]);
        } else if (state?.error) {
            setMessages(prev => [...prev, { role: 'bot', content: state.error as string }]);
        }
    }, [state]);

    useEffect(() => {
        if (scrollAreaRef.current) {
            scrollAreaRef.current.scrollTo({
                top: scrollAreaRef.current.scrollHeight,
                behavior: 'smooth',
            });
        }
    }, [messages]);

    const handleFormSubmit = (formData: FormData) => {
        const currentQuery = formData.get('query') as string;
        if (!currentQuery.trim()) return;

        setMessages(prev => [...prev, { role: 'user', content: currentQuery }]);
        formAction(formData);
        setQuery('');
    };

    return (
        <div className="flex flex-col h-full">
            <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
                <div className="space-y-6">
                    {messages.map((message, index) => (
                        <div
                            key={index}
                            className={cn(
                                'flex items-start gap-4',
                                message.role === 'user' ? 'justify-end' : 'justify-start'
                            )}
                        >
                            {message.role === 'bot' && (
                                <Avatar className="h-9 w-9 border">
                                    <AvatarFallback>
                                        <Bot />
                                    </AvatarFallback>
                                </Avatar>
                            )}
                            <div
                                className={cn(
                                    'max-w-md rounded-lg p-3 text-sm',
                                    message.role === 'user'
                                        ? 'bg-primary text-primary-foreground'
                                        : 'bg-muted'
                                )}
                            >
                                <p className="whitespace-pre-wrap">{message.content}</p>
                            </div>
                            {message.role === 'user' && userAvatar && (
                                <Avatar className="h-9 w-9 border">
                                    <Image src={userAvatar.imageUrl} alt="User" width={36} height={36} className="rounded-full" data-ai-hint={userAvatar.imageHint}/>
                                    <AvatarFallback>
                                        <CircleUser />
                                    </AvatarFallback>
                                </Avatar>
                            )}
                        </div>
                    ))}
                </div>
            </ScrollArea>
            <div className="border-t bg-card p-4">
                <form
                    ref={formRef}
                    action={handleFormSubmit}
                    className="flex items-center gap-2"
                >
                    <Input
                        name="query"
                        placeholder="Ask about timetables, conflicts, or faculty schedules..."
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        className="flex-1"
                        autoComplete="off"
                        disabled={isPending}
                    />
                    <SubmitButton />
                </form>
            </div>
        </div>
    );
}

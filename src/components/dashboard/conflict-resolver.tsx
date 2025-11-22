"use client";

import { AlertCircle, Bot } from "lucide-react";
import { useActionState, useFormStatus } from "react-dom";
import { getConflictResolution } from "@/lib/actions";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useEffect, useState } from "react";

type Conflict = {
  id: string;
  description: string;
  status: string;
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button size="sm" type="submit" disabled={pending}>
      <Bot className="mr-2 h-4 w-4" />
      {pending ? "Analyzing..." : "Resolve with AI"}
    </Button>
  );
}

export default function ConflictResolver({ conflict }: { conflict: Conflict }) {
  const [state, formAction, isPending] = useActionState(getConflictResolution, null);
  const [isDialogOpen, setDialogOpen] = useState(false);
  
  useEffect(() => {
    if (state?.suggestion || state?.error) {
      setDialogOpen(true);
    }
  }, [state]);

  return (
    <>
      <Card className="bg-destructive/10 border-destructive/50">
        <CardHeader>
          <div className="flex items-center gap-3">
            <AlertCircle className="h-6 w-6 text-destructive" />
            <div>
              <CardTitle className="font-headline text-destructive">
                Conflict Detected: {conflict.id}
              </CardTitle>
              <CardDescription className="text-destructive/80">
                Status: {conflict.status}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-destructive/90 mb-4">{conflict.description}</p>
          <form action={formAction}>
            <input type="hidden" name="conflictDescription" value={conflict.description} />
            <SubmitButton />
          </form>
        </CardContent>
      </Card>

      <AlertDialog open={isDialogOpen} onOpenChange={setDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="font-headline flex items-center gap-2">
              <Bot className="h-5 w-5" /> AI Resolution Suggestion
            </AlertDialogTitle>
            <AlertDialogDescription>
              {state?.suggestion || state?.error || "No suggestion available."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Close</AlertDialogCancel>
            <AlertDialogAction>Apply (Not Implemented)</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

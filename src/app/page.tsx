"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Home() {
  const [inputValue, setInputValue] = useState("");
  const [submittedText, setSubmittedText] = useState("");

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmittedText(inputValue);
  };

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-headline tracking-tight">Blanc Canvas</CardTitle>
          <CardDescription>A simple space to write and see your text.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="text-input">Your Text</Label>
              <Input
                id="text-input"
                type="text"
                placeholder="Type something here..."
                value={inputValue}
                onChange={handleInputChange}
              />
            </div>
            <Button type="submit" className="w-full">
              Submit
            </Button>
          </form>

          {submittedText && (
            <div className="mt-6 w-full rounded-md border bg-muted p-4">
              <p className="text-sm text-muted-foreground">You submitted:</p>
              <p className="mt-1 text-lg font-medium text-foreground break-words">{submittedText}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </main>
  );
}

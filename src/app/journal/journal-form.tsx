"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import {
  generateJournalEntry,
  suggestJournalTopic,
  type GenerateJournalEntryOutput,
} from "@/ai/flows/ai-journaling";
import { Loader2 } from "lucide-react";

const formSchema = z.object({
  topic: z.string().min(3, "Topic must be at least 3 characters long."),
  userInput: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function JournalForm() {
  const [loading, setLoading] = useState(false);
  const [suggesting, setSuggesting] = useState(false);
  const [journalEntry, setJournalEntry] = useState<GenerateJournalEntryOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: "",
      userInput: "",
    },
  });

  const handleSuggestTopic = async () => {
    setSuggesting(true);
    setJournalEntry(null);
    try {
      const { topic } = await suggestJournalTopic();
      form.setValue("topic", topic);
      toast({
        title: "Topic Suggested!",
        description: "A trending topic has been filled in for you.",
      });
    } catch (error) {
      console.error("Error suggesting topic:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not suggest a topic. Please try again.",
      });
    } finally {
      setSuggesting(false);
    }
  };

  const onSubmit = async (values: FormValues) => {
    setLoading(true);
    setJournalEntry(null);
    try {
      const entry = await generateJournalEntry(values);
      setJournalEntry(entry);
    } catch (error) {
      console.error("Error generating journal entry:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not generate entry. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Create a New Entry</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-4 items-end">
                <div className="w-full">
                  <FormField
                    control={form.control}
                    name="topic"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Topic</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., A recent personal achievement" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleSuggestTopic}
                  disabled={suggesting || loading}
                  className="w-full sm:w-auto flex-shrink-0"
                >
                  {suggesting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Suggest Topic
                </Button>
              </div>

              <FormField
                control={form.control}
                name="userInput"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Optional Input</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Add any specific thoughts or notes to guide the AI..."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" disabled={loading || suggesting}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Generate Entry
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {(loading || journalEntry) && (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">
                    {loading ? "Generating your entry..." : journalEntry?.title}
                </CardTitle>
            </CardHeader>
            <CardContent>
                {loading ? (
                    <div className="space-y-4">
                        <div className="h-4 bg-muted rounded w-3/4 animate-pulse"></div>
                        <div className="h-4 bg-muted rounded w-full animate-pulse"></div>
                        <div className="h-4 bg-muted rounded w-5/6 animate-pulse"></div>
                    </div>
                ) : (
                    <div className="prose prose-lg dark:prose-invert max-w-none text-foreground whitespace-pre-wrap">
                        {journalEntry?.content}
                    </div>
                )}
            </CardContent>
        </Card>
      )}
    </div>
  );
}

import { JournalForm } from './journal-form';

export default function JournalPage() {
  return (
    <div className="container py-12">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="font-headline text-4xl font-bold tracking-tight">AI Journal</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Generate a journal entry from a topic, or let AI suggest one for you.
          </p>
        </div>
        <JournalForm />
      </div>
    </div>
  );
}

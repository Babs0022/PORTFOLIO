import { Card, CardContent } from "@/components/ui/card";

export function Philosophy() {
  return (
    <section id="philosophy" className="bg-secondary py-20 md:py-32">
      <div className="container">
        <div className="max-w-3xl mx-auto flex flex-col gap-8 items-center">
          <div className="text-center">
            <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">
              My Philosophy & What I'm Doing Now
            </h2>
          </div>
          <Card className="w-full">
            <CardContent className="p-6">
                <blockquote className="border-l-2 border-primary pl-4 italic text-lg text-foreground">
                "I believe AI should be more than just a tool. It should be conversational, contextual, and feel alive. Technology should adapt to us, not the other way around."
                </blockquote>
            </CardContent>
          </Card>
          <p className="text-center text-lg text-muted-foreground font-semibold">
            Right now, my entire focus is dedicated to making this vision a reality with KorbinAI.
          </p>
        </div>
      </div>
    </section>
  );
}

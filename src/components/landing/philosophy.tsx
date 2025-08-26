import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const productPhilosophies = [
  "Start small, stay weird, ship often.",
  "You don't need permission to start. You need courage to keep going.",
];

const communityPhilosophies = [
    "Communities don't scale. Trust does.",
    "Communities that thrive have a clear 'why' behind them.",
    "Start with a small group of committed individuals who understand your vision. These founding members will help set the tone and culture of your community.",
    "Quality is more important than quantity, especially in the early stages.",
    "Always prioritize providing value to your members over extracting value from them.",
    "The real magic of a brand community starts happening when you help users build connections with each other.",
    "Focus on quality interactions rather than rapid growth.",
]

export function Philosophy() {
  return (
    <section id="philosophy" className="bg-secondary py-20 md:py-32">
      <div className="container">
        <div className="max-w-3xl mx-auto flex flex-col gap-12 items-center">
          <div className="text-center">
            <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">
              My Philosophies
            </h2>
          </div>

          <div className="w-full grid grid-cols-1 gap-8">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">On AI</CardTitle>
                </CardHeader>
                <CardContent>
                    <blockquote className="border-l-2 border-primary pl-4 italic text-lg text-foreground">
                    "I believe AI should be more than just a tool. It should be more of a collaborative partner, conversational, contextual, and feel alive. Technology should adapt to us, not the other way around."
                    </blockquote>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">On Building Products</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {productPhilosophies.map((p, i) => (
                        <blockquote key={i} className="border-l-2 border-primary pl-4 italic text-lg text-foreground">
                            "{p}"
                        </blockquote>
                    ))}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">On Building Communities</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {communityPhilosophies.map((p, i) => (
                        <blockquote key={i} className="border-l-2 border-primary pl-4 italic text-lg text-foreground">
                            "{p}"
                        </blockquote>
                    ))}
                </CardContent>
            </Card>

          </div>

          <p className="text-center text-lg text-muted-foreground font-semibold">
            Right now, my entire focus is dedicated to making this vision a reality with KorbinAI.
          </p>
        </div>
      </div>
    </section>
  );
}

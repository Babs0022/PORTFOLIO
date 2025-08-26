import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function About() {
  return (
    <section id="about" className="bg-secondary py-20 md:py-32">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center flex flex-col gap-6">
          <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">
            My Journey
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            I started as a community builder, fell in love with solving problems which led me to product design and management. My restless curiosity pushed me to constantly experiment with new ideas. Now, I'm channeling all that energy and experience as a focused founder, building something I truly believe in.
          </p>
        </div>
      </div>
    </section>
  );
}

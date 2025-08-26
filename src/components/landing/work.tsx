import Link from "next/link";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const KorbinAILogo = () => (
    <svg viewBox="0 0 100 100" className="w-12 h-12 text-primary" fill="currentColor">
      <path d="M20,20 L40,20 L40,80 L20,80 Z" />
      <path d="M80,20 L60,50 L80,80" stroke="currentColor" strokeWidth="15" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

export function Work() {
  return (
    <section id="work" className="py-20 md:py-32">
      <div className="container flex flex-col gap-12">
        <div className="text-center">
            <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">My Work</h2>
        </div>
        
        <Card className="w-full overflow-hidden">
            <div className="grid md:grid-cols-2">
                <div className="p-6 md:p-8 flex flex-col justify-center">
                    <CardHeader className="p-0 mb-4">
                        <div className="flex items-center gap-4 mb-4">
                            <KorbinAILogo />
                            <div>
                                <CardTitle className="font-headline text-2xl md:text-3xl">KorbinAI</CardTitle>
                                <CardDescription>
                                    <a href="https://github.com/babs/korbinai-example" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:underline text-primary">
                                        korbinai.com <ExternalLink className="w-4 h-4" />
                                    </a>
                                </CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-0">
                        <p className="text-lg text-muted-foreground mb-4">
                            Redefining how humans and AI converse through a context-aware, personable, and truly interactive platform.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            <Badge variant="secondary">Next.js</Badge>
                            <Badge variant="secondary">Genkit</Badge>
                            <Badge variant="secondary">Firebase</Badge>
                            <Badge variant="secondary">Tailwind CSS</Badge>
                        </div>
                    </CardContent>
                </div>
                <div className="relative min-h-[300px] md:min-h-0">
                    <Image 
                        src="https://picsum.photos/800/600"
                        alt="KorbinAI application screenshot"
                        fill
                        className="object-cover"
                        data-ai-hint="app screenshot"
                    />
                </div>
            </div>
        </Card>
      </div>
    </section>
  );
}

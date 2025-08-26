import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const KorbinAILogo = () => (
    <svg viewBox="0 0 100 100" className="w-12 h-12 text-primary" fill="currentColor">
      <path d="M20,20 L40,20 L40,80 L20,80 Z" />
      <path d="M80,20 L60,50 L80,80" stroke="currentColor" strokeWidth="15" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

const pastExperiments = [
  { name: "MySphere", description: "A decentralized social platform." },
  { name: "Briefly", description: "AI-powered text summarization tool." },
  { name: "MINTn", description: "Simplified NFT minting service." },
  { name: "Edge", description: "A platform for curated learning paths." },
];

export function Work() {
  return (
    <section id="work" className="py-20 md:py-32">
      <div className="container flex flex-col gap-12">
        <div className="text-center">
            <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">My Work</h2>
        </div>
        
        <Card className="w-full">
            <CardHeader>
                <div className="flex items-center gap-4">
                    <KorbinAILogo />
                    <div>
                        <CardTitle className="font-headline text-2xl">KorbinAI</CardTitle>
                        <CardDescription>
                            <a href="https://github.com/babs/korbinai-example" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:underline text-primary">
                                korbin.ai <ExternalLink className="w-4 h-4" />
                            </a>
                        </CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-lg text-muted-foreground">
                    Redefining how humans and AI converse through a context-aware, personable, and truly interactive platform.
                </p>
            </CardContent>
        </Card>

        <div>
          <h3 className="font-headline text-2xl md:text-3xl font-bold tracking-tight text-center mb-8">
            Past Experiments
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {pastExperiments.map((exp) => (
              <Card key={exp.name} className="text-center">
                <CardHeader>
                  <CardTitle>{exp.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{exp.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

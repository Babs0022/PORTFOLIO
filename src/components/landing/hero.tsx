import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AnimatedTagline } from "./animated-tagline";

export function Hero() {
  return (
    <section id="hero" className="container py-20 md:py-32">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col gap-6 text-center md:text-left">
          <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter">
            Elijah Babatunde — Babs
          </h1>
          <AnimatedTagline />
          <p className="text-lg text-muted-foreground">
            Founder of KorbinAI, a platform redefining how humans and AI converse.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button size="lg" asChild>
              <a href="https://github.com/babs/korbinai-example" target="_blank" rel="noopener noreferrer">Explore KorbinAI</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/#contact">Connect With Me</Link>
            </Button>
          </div>
        </div>
        <div className="flex justify-center">
          <Image
            src="https://picsum.photos/400/400"
            alt="Elijah 'Babs' Babatunde"
            width={400}
            height={400}
            className="rounded-[3rem] shadow-2xl"
            priority
            data-ai-hint="portrait person"
          />
        </div>
      </div>
    </section>
  );
}

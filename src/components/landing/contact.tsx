"use client";

import { Button } from "@/components/ui/button";
import { Mail, Twitter, Send, User } from "lucide-react";
import { InlineWidget } from "react-calendly";
import { useEffect, useState } from "react";

const contactLinks = [
  { name: "Email", href: "mailto:babseli933@gmail.com", user: "babseli933@gmail.com", icon: <Mail /> },
  { name: "X (Twitter)", href: "https://x.com/babsbuild", user: "@babsbuild", icon: <Twitter /> },
  { name: "Farcaster", href: "https://warpcast.com/babsbuild.eth", user: "babsbuild.eth", icon: <User /> },
  { name: "Telegram", href: "https://t.me/babsbuild", user: "@babsbuild", icon: <Send /> },
];

export function Contact() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section id="contact" className="py-20 md:py-32">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">
            Let's Connect
          </h2>
          <p className="text-lg text-muted-foreground mt-2">
            Find me on any of these platforms, or schedule a call below.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div className="max-w-sm mx-auto w-full grid grid-cols-1 gap-4">
            {contactLinks.map((link) => (
                <Button key={link.name} variant="outline" size="lg" className="justify-start" asChild>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                    <div className="flex items-center gap-4">
                    {link.icon}
                    <span>{link.name}</span>
                    <span className="text-muted-foreground ml-auto">{link.user}</span>
                    </div>
                </a>
                </Button>
            ))}
            </div>
            <div>
                <h3 className="font-headline text-2xl font-bold tracking-tight text-center md:text-left mb-4">Schedule a call</h3>
                <div className="min-h-[700px]">
                    {mounted && (
                        <InlineWidget 
                            url="https://calendly.com/team-korbinai/30min"
                            styles={{height: '700px'}}
                        />
                    )}
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}

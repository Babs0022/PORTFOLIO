"use client";

import { Button } from "@/components/ui/button";
import { Mail, Twitter, Send, User, Calendar } from "lucide-react";
import { PopupButton } from "react-calendly";
import { useEffect, useState } from "react";

const contactLinks = [
  { name: "Email", href: "mailto:babseli933@gmail.com", user: "babseli933@gmail.com", icon: <Mail /> },
  { name: "X (Twitter)", href: "https://x.com/babsbuild", user: "@babsbuild", icon: <Twitter /> },
  { name: "Farcaster", href: "https://warpcast.com/babsbuild.eth", user: "babsbuild.eth", icon: <User /> },
  { name: "Telegram", href: "https://t.me/babsbuild", user: "@babsbuild", icon: <Send /> },
];

export function Contact() {
  const [rootElement, setRootElement] = useState<HTMLElement | null>(null);

  useEffect(() => {
    if (typeof document !== "undefined") {
      setRootElement(document.getElementById("__next"));
    }
  }, []);

  return (
    <section id="contact" className="py-20 md:py-32">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">
            Let's Connect
          </h2>
          <p className="text-lg text-muted-foreground mt-2">
            Find me on any of these platforms, or schedule a call.
          </p>
        </div>
        <div className="max-w-sm mx-auto grid grid-cols-1 gap-4">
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
          {rootElement && (
            <PopupButton
              url="https://calendly.com/team-korbinai/30min"
              rootElement={rootElement}
              text="Schedule a Call"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8"
            />
          )}
        </div>
      </div>
    </section>
  );
}

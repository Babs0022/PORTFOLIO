"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const roles = ["Community Builder.", "Product Designer/Manager.", "Restless Experimenter.", "Founder.", "Techy."];

export function AnimatedTagline() {
  const [visibleRolesCount, setVisibleRolesCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleRolesCount((prevCount) => {
        if (prevCount < roles.length) {
          return prevCount + 1;
        }
        clearInterval(interval);
        return prevCount;
      });
    }, 700);

    return () => clearInterval(interval);
  }, []);

  return (
    <p className="text-xl md:text-2xl text-muted-foreground min-h-[5rem] md:min-h-[2rem]">
      {roles.map((role, index) => (
        <span
          key={role}
          className={cn(
            "transition-opacity duration-700 mr-2",
            index < visibleRolesCount ? "opacity-100" : "opacity-0"
          )}
        >
          {role}
        </span>
      ))}
    </p>
  );
}

import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className="font-bold font-headline">BabsBuild</span>
          </Link>
        </div>
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <Link href="/#about" className="transition-colors hover:text-primary">About</Link>
          <Link href="/#skills" className="transition-colors hover:text-primary">Skills</Link>
          <Link href="/#work" className="transition-colors hover:text-primary">Work</Link>
          <Link href="/#philosophy" className="transition-colors hover:text-primary">Philosophy</Link>
          <Link href="/#contact" className="transition-colors hover:text-primary">Contact</Link>
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <Button asChild>
            <Link href="/journal">AI Journal</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

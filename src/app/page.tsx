import { Hero } from "@/components/landing/hero";
import { About } from "@/components/landing/about";
import { Work } from "@/components/landing/work";
import { Philosophy } from "@/components/landing/philosophy";
import { Contact } from "@/components/landing/contact";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <About />
      <Work />
      <Philosophy />
      <Contact />
    </div>
  );
}

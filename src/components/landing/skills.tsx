import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Package, Palette, Code } from "lucide-react";

const skills = [
  {
    icon: <Users className="w-8 h-8 text-primary" />,
    title: "Community Building",
    description: "I cultivate and grow online communities, fostering connection and engagement around shared interests and goals.",
  },
  {
    icon: <Package className="w-8 h-8 text-primary" />,
    title: "Product Building",
    description: "From idea to launch, I'm passionate about designing and developing products that solve real-world problems.",
  },
  {
    icon: <Palette className="w-8 h-8 text-primary" />,
    title: "Graphics Design",
    description: "I occasionally dive into the world of visual design, creating graphics that are both beautiful and functional.",
  },
  {
    icon: <Code className="w-8 h-8 text-primary" />,
    title: "Vibe-Coding",
    description: "I enjoy the creative process of coding with a good vibe, turning ideas into reality through focused and enjoyable sessions.",
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-20 md:py-32">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">
            What I Do
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill) => (
            <Card key={skill.title} className="text-center flex flex-col items-center">
              <CardHeader>
                {skill.icon}
              </CardHeader>
              <CardContent className="flex flex-col gap-2">
                <CardTitle className="font-headline text-xl">{skill.title}</CardTitle>
                <p className="text-muted-foreground">{skill.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

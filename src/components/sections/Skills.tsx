
import React from 'react';

import { Code2, UserCircle2, Zap, GitBranch, Layers, Smartphone, Server } from 'lucide-react';
import SkillCard from '../ui/SkillCard';

export function Skills() {
  const categories = [
    {
      title: "Hard Skills",
      icon: <Code2 className="h-5 w-5 text-primary" />,
      skills: [
        { name: "JavaScript/TypeScript", level: "Expert" },
        { name: "React.js / Next.js", level: "Expert" },
        { name: "HTML / CSS", level: "Expert" },
        { name: "Zustand / Redux", level: "Advanced" },
        { name: "React Query", level: "Advanced" },
        { name: "Tailwind CSS", level: "Expert" },
        { name: "REST APIs / WebSockets", level: "Proficient" },
        { name: "Firebase", level: "Proficient" },
        { name: "AntD / Mantine / Chakra", level: "Advanced" }
      ]
    },
    {
      title: "Soft Skills",
      icon: <UserCircle2 className="h-5 w-5 text-primary" />,
      skills: [
        { name: "Communication", level: "Advanced" },
        { name: "Time Management", level: "Expert" },
        { name: "Teamwork", level: "Expert" },
        { name: "Self-motivation", level: "Advanced" },
        { name: "Problem Solving", level: "Expert" }
      ]
    }
  ];


  const tools = [
    { name: "Git / GitHub", Icon: GitBranch },
    { name: "Agile / Scrum", Icon: Layers },
    { name: "Responsive Design", Icon: Smartphone },
    { name: "Axios", Icon: Server },
    { name: "Performance Tuning", Icon: Zap },
  ];

  return (
    <section id="skills" className="bg-secondary/30">
      <div className="section-container">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Expertise & <span className="text-primary">Capabilities</span></h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive overview of my technical toolkit and interpersonal skills developed through years of building complex web applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat, idx) => (
            <div key={idx} className="space-y-6">
              <div className="flex items-center gap-3 pb-2 border-b border-border">
                {cat.icon}
                <h3 className=" font-bold uppercase tracking-wider text-sm">{cat.title}</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {cat.skills.map((skill, sIdx) => (
                  <SkillCard key={sIdx} skill={skill} sIdx={sIdx} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <h3 className="text-center text-sm font-bold uppercase tracking-widest text-muted mb-8">Tools I work with daily</h3>
          <ul className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {tools.map(({ name, Icon }) => (
              <li key={name} className="flex items-center gap-2 rounded-full border border-border/60 bg-card/50 px-4 py-2 text-sm font-semibold text-foreground/80 hover:text-primary hover:border-primary/50 transition-colors">
                <Icon className="h-4 w-4" aria-hidden /> {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

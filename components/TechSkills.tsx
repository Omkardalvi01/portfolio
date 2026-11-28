// components/TechSkills.tsx
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaGithub,
  FaPython,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiFirebase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiPostgresql,
  SiPrisma,
  SiSupabase,
  SiMongodb,
  SiExpress,
} from "react-icons/si";

const skills = [
  { name: "React", icon: FaReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "JavaScript", icon: FaJsSquare },
  { name: "TypeScript", icon: SiTypescript },
  { name: "HTML5", icon: FaHtml5 },
  { name: "CSS3", icon: FaCss3Alt },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Node.js", icon: FaNodeJs },
  { name: "Firebase", icon: SiFirebase },
  { name: "Vercel", icon: SiVercel },
  { name: "GitHub", icon: FaGithub },
  { name: "Python", icon: FaPython },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Prisma", icon: SiPrisma },
  { name: "Supabase", icon: SiSupabase },
  { name: "MongoDB", icon: SiMongodb },
  { name: "React", icon: FaReact },
  { name: "Express", icon: SiExpress },
];

export default function TechSkills() {
  return (
    <section className="flex flex-col items-center bg-secondary py-12">
      {/* Title */}
      <h2 className="mb-6 text-2xl font-bold text-foreground md:text-4xl">
        Tech I have worked with
      </h2>
      {/* Moving Rows */}
      <div className="flex flex-col gap-8 overflow-hidden w-screen">
        {/* First Row */}
        <div className="flex gap-6 animate-[marquee_20s_linear_infinite]">
          {[...skills, ...skills].map((skill, index) => (
            <div
              key={`row1-${index}`}
              className="flex w-28 items-center rounded-md border-2 border-border bg-card p-2 shadow-[6px_6px_0_var(--border)] md:w-48 md:p-4"
            >
              <skill.icon className="mr-2 h-5 w-5 text-foreground md:mr-4 md:h-8 md:w-8" />
              <span className="text-[10px] font-medium text-card-foreground md:text-sm">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
        {/* Second Row (Reverse Direction) */}
        <div className="flex gap-6 animate-[marquee-reverse_20s_linear_infinite]">
          {[...skills, ...skills].map((skill, index) => (
            <div
              key={`row2-${index}`}
              className="flex w-28 items-center rounded-md border-2 border-border bg-card p-2 shadow-[-6px_-6px_0_var(--border)] md:w-48 md:p-4"
            >
              <skill.icon className="mr-2 h-5 w-5 text-foreground md:mr-4 md:h-8 md:w-8" />
              <span className="text-[10px] font-medium text-card-foreground md:text-sm">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

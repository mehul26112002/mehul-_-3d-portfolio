import { motion } from 'motion/react';

const skills = [
  { name: "React / Next.js", level: 95, color: "bg-neon-cyan" },
  { name: "TypeScript", level: 90, color: "bg-neon-purple" },
  { name: "Three.js / R3F", level: 85, color: "bg-neon-cyan" },
  { name: "Node.js / Express", level: 88, color: "bg-neon-purple" },
  { name: "Tailwind CSS", level: 92, color: "bg-neon-cyan" },
  { name: "PostgreSQL / MongoDB", level: 80, color: "bg-neon-purple" },
];

export function Skills() {
  return (
    <section id="skills" className="py-32 px-6 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Technical <span className="text-neon-cyan">Arsenal</span></h2>
            <p className="text-white/50 mb-10 leading-relaxed">
              My expertise spans across the entire modern web stack. I specialize in creating 
              performant, accessible, and visually stunning applications using the latest tools.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {["Performance", "Scalability", "3D Graphics", "Clean Code"].map((tag) => (
                <div key={tag} className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-mono text-white/70">
                  # {tag}
                </div>
              ))}
            </div>
          </motion.div>

          <div className="space-y-8">
            {skills.map((skill, i) => (
              <div key={skill.name}>
                <div className="flex justify-between mb-2">
                  <span className="font-medium text-white/80">{skill.name}</span>
                  <span className="font-mono text-neon-cyan">{skill.level}%</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className={`h-full ${skill.color} shadow-[0_0_10px_rgba(0,242,255,0.3)]`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

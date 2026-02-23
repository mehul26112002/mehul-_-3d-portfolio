import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: "Cyber Commerce",
    desc: "A futuristic e-commerce platform with 3D product previews and real-time inventory management.",
    tech: ["Next.js", "Three.js", "Stripe"],
    image: "https://picsum.photos/seed/cyber/800/600",
    github: "#",
    demo: "#"
  },
  {
    title: "Nebula Dashboard",
    desc: "Advanced analytics dashboard for space exploration data, featuring interactive WebGL charts.",
    tech: ["React", "D3.js", "Firebase"],
    image: "https://picsum.photos/seed/nebula/800/600",
    github: "#",
    demo: "#"
  },
  {
    title: "Synth AI",
    desc: "AI-powered music generation tool with a custom 3D audio visualizer interface.",
    tech: ["Python", "React", "Web Audio API"],
    image: "https://picsum.photos/seed/synth/800/600",
    github: "#",
    demo: "#"
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured <span className="text-neon-cyan">Projects</span></h2>
          <p className="text-white/40">A collection of my most ambitious digital creations.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ y: -10 }}
              className="glass-card overflow-hidden group"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg to-transparent opacity-60"></div>
              </div>
              
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map(t => (
                    <span key={t} className="text-[10px] font-mono px-2 py-1 bg-white/5 rounded text-white/50 uppercase tracking-wider">
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-neon-cyan transition-colors">{project.title}</h3>
                <p className="text-white/40 text-sm mb-6 line-clamp-2">
                  {project.desc}
                </p>
                <div className="flex items-center gap-4">
                  <a href={project.github} className="text-white/60 hover:text-white transition-colors"><Github size={20} /></a>
                  <a href={project.demo} className="text-white/60 hover:text-neon-cyan transition-colors"><ExternalLink size={20} /></a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

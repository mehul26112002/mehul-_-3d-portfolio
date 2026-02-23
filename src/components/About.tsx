import { motion } from 'motion/react';
import { User, Code, Rocket } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">About <span className="text-neon-purple">Me</span></h2>
          <div className="w-20 h-1 bg-neon-cyan mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <User className="text-neon-cyan" size={32} />,
              title: "Who I Am",
              desc: "A passionate developer based in the digital realm, dedicated to pushing the boundaries of web technology."
            },
            {
              icon: <Code className="text-neon-purple" size={32} />,
              title: "What I Do",
              desc: "I build scalable full-stack applications with a focus on interactive 3D elements and smooth user experiences."
            },
            {
              icon: <Rocket className="text-neon-cyan" size={32} />,
              title: "My Mission",
              desc: "To bridge the gap between imagination and reality through cutting-edge web development and design."
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="glass-card p-8 hover:neon-border-cyan transition-all group"
            >
              <div className="mb-6 p-4 bg-white/5 rounded-2xl w-fit group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{item.title}</h3>
              <p className="text-white/50 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

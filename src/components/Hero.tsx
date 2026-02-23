import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const roles = ["Full Stack Developer", "UI/UX Designer", "3D Web Enthusiast"];

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
        if (displayText === currentRole) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
        if (displayText === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="home" className="min-h-screen flex items-center px-6 pt-20">
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-neon-cyan font-mono text-sm tracking-widest uppercase mb-4 block"
          >
            Welcome to my universe
          </motion.span>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
            I'm <span className="neon-text-cyan">Mehul</span>
          </h1>
          <div className="h-12 mb-8">
            <p className="text-2xl md:text-3xl text-white/60 font-light">
              {displayText}
              <span className="animate-pulse text-neon-purple ml-1">|</span>
            </p>
          </div>
          <p className="text-white/40 max-w-md mb-10 leading-relaxed">
            Crafting immersive digital experiences where code meets creativity. 
            Specializing in building high-performance 3D web applications.
          </p>
          <div className="flex flex-wrap gap-4">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-neon-cyan text-dark-bg font-bold rounded-full flex items-center gap-2 hover:shadow-[0_0_20px_rgba(0,242,255,0.5)] transition-all"
            >
              View Projects <ArrowRight size={18} />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border border-white/10 hover:border-neon-purple/50 rounded-full font-bold transition-all"
            >
              Contact Me
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

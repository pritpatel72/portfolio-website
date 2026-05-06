import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20">
      <div className="section-container text-center md:text-left">
        <div className="grid md:grid-cols-2 items-center gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.h2 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-primary font-semibold tracking-wider mb-4 uppercase text-sm"
            >
              Available for projects
            </motion.h2>
            <motion.h1 
              className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Hi, I’m <span className="text-primary">Prit Patel</span>
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <span className="font-semibold text-slate-900 dark:text-white">Frontend Developer (React.js)</span>. 
              I build responsive and user-friendly web applications using React.js and modern UI technologies.
            </motion.p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <a href="#projects" className="btn-primary flex items-center justify-center gap-2">
                View Projects <ArrowRight size={18} />
              </a>
              <a href="#contact" className="btn-secondary">
                Contact Me
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hidden md:block relative"
          >
            {/* Visual element like a floating card or abstract shape */}
            <div className="w-96 h-96 bg-blue-500/10 rounded-full absolute -top-10 -left-10 blur-3xl animate-pulse"></div>
            <div className="w-80 h-80 bg-blue-600/10 rounded-full absolute -bottom-10 -right-10 blur-3xl animate-pulse delay-700"></div>
            <div className="relative bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-2xl border border-blue-100 dark:border-slate-700">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <pre className="text-sm font-mono text-primary/80">
                <code>{`const developer = {
  name: 'Prit Patel',
  role: 'Frontend Developer',
  skills: ['React', 'Tailwind', 'Node'],
  location: 'Ahmedabad, India'
};`}</code>
              </pre>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

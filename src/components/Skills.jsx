import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Layout, Database, GitBranch, Cpu, Globe } from 'lucide-react';

const skills = [
  { name: 'HTML, CSS, JS', icon: <Globe className="text-orange-500" />, desc: 'Core web technologies' },
  { name: 'React.js', icon: <Code2 className="text-blue-500" />, desc: 'useState, useEffect, Context API' },
  { name: 'Tailwind CSS', icon: <Layout className="text-cyan-500" />, desc: 'Modern utility-first styling' },
  { name: 'Node.js & Express', icon: <Cpu className="text-green-500" />, desc: 'Backend basics' },
  { name: 'MongoDB', icon: <Database className="text-emerald-500" />, desc: 'NoSQL database' },
  { name: 'Git & GitHub', icon: <GitBranch className="text-gray-700 dark:text-gray-300" />, desc: 'Version control' },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">My Skills</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Technologies I use to bring ideas to life.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass p-6 rounded-2xl hover:shadow-xl transition-all border-slate-200 dark:border-slate-800"
            >
              <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center mb-4">
                {skill.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{skill.name}</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                {skill.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

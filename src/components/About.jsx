import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-20 bg-slate-50 dark:bg-slate-900/50">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-8">About Me</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
            I am a passionate Frontend Developer based in Ahmedabad, Gujarat, India. 
            I specialize in building high-performance, accessible, and beautiful web applications using React.js.
          </p>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 leading-relaxed">
            With a strong foundation in modern UI technologies like Tailwind CSS and Framer Motion, 
            I focus on creating seamless user experiences. I also have basic knowledge of backend development 
            using Node.js and MongoDB, allowing me to understand and contribute to full-stack projects.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center mt-12">
            <div>
              <h3 className="text-3xl font-bold text-primary mb-1">1+</h3>
              <p className="text-sm text-slate-500 uppercase tracking-wider">Years Experience</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-primary mb-1">10+</h3>
              <p className="text-sm text-slate-500 uppercase tracking-wider">Projects Done</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-primary mb-1">Ahmedabad</h3>
              <p className="text-sm text-slate-500 uppercase tracking-wider">Location</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-primary mb-1">Remote</h3>
              <p className="text-sm text-slate-500 uppercase tracking-wider">Availability</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

import React from 'react';

const Footer = () => {
  return (
    <footer className="py-10 border-t border-slate-200 dark:border-slate-800 text-center">
      <div className="section-container py-0">
        <p className="text-slate-500 dark:text-slate-400 text-sm">
          © {new Date().getFullYear()} Prit Patel. Built with React & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

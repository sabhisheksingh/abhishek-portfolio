import React from 'react';

const Footer = () => {
  return (
    <footer className="py-8 border-t border-borderMuted/30 text-center relative z-10">
      <div className="max-w-7xl mx-auto px-4">
        <p className="text-textMuted text-sm mb-2">
          Built by Abhishek Singh · 2026
        </p>
        <p className="text-textMuted/60 text-xs font-mono">
          &larr; Made with React & Tailwind CSS &rarr;
        </p>
      </div>
    </footer>
  );
};

export default Footer;

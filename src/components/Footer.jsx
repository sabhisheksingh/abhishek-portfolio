import React from 'react';
import { GithubIcon, LinkedinIcon } from './icons/BrandIcons';

const Footer = () => {
  return (
    <footer className="py-8 border-t border-borderMuted/30 text-center relative z-10">
      <div className="max-w-7xl mx-auto px-4">
        <p className="text-textMuted text-sm mb-4">
          Built by Abhishek Singh &copy; 2026
        </p>
        <div className="flex justify-center gap-6 mb-4">
          <a href="https://github.com/sabhisheksingh" target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile" className="text-textMuted hover:text-primary transition-colors">
            <GithubIcon size={20} />
          </a>
          <a href="https://www.linkedin.com/in/sabhisheksingh" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile" className="text-textMuted hover:text-secondary transition-colors">
            <LinkedinIcon size={20} />
          </a>
        </div>
        <p className="text-textMuted/60 text-xs font-mono">
          &larr; Made with React & Tailwind CSS &rarr;
        </p>
      </div>
    </footer>
  );
};

export default Footer;

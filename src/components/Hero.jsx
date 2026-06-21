import React from 'react';
import { Mail, Download, ArrowRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons/BrandIcons';
import useTypewriter from '../hooks/useTypewriter';

const Hero = () => {
  const roles = [
    'Data Science Analyst',
    'Machine Learning Engineer',
    'Full-Stack Developer',
    'Python & SQL Developer'
  ];
  
  const typedText = useTypewriter(roles, 80, 50, 2000);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.05)_0,rgba(248,248,246,1)_100%)] dark:bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.1)_0,rgba(10,15,30,1)_100%)] transition-colors duration-300"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 dark:bg-primary/20 rounded-full blur-[120px] opacity-30 dark:opacity-50 mix-blend-multiply dark:mix-blend-screen transition-all duration-300"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-secondary/20 dark:bg-secondary/20 rounded-full blur-[100px] opacity-20 dark:opacity-40 mix-blend-multiply dark:mix-blend-screen translate-x-1/4 transition-all duration-300"></div>
        
        {/* Subtle dot grid */}
        <div className="absolute inset-0 dot-grid transition-colors duration-300"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in-up">
          <p className="text-secondary font-mono mb-4 text-lg">Hi, I'm</p>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-textPrimary tracking-tight">
            Abhishek Singh
          </h1>
          
          <div className="h-[40px] md:h-[60px] mb-8">
            <h2 className="text-2xl md:text-4xl font-display font-medium text-textMuted">
              <span className="text-gradient font-bold">{typedText}</span>
              <span className="animate-pulse text-primary ml-1">|</span>
            </h2>
          </div>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-textMuted mb-10 leading-relaxed">
            Building intelligent systems that turn raw data into real decisions. Open to Data Science, ML, and Analytics roles.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <a 
              href="#projects"
              className="group relative px-8 py-3 rounded-lg bg-primary text-white font-medium hover:bg-primary/90 transition-all duration-300 flex items-center gap-2 overflow-hidden w-full sm:w-auto justify-center"
            >
              <span className="relative z-10 flex items-center gap-2">
                View My Projects
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>
            
            <a 
              href="https://drive.google.com/file/d/1ZXEs831034G8uFCLIptdQX7XObWTQwVm/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Resume"
              className="px-8 py-3 rounded-lg border border-borderMuted hover:border-primary/50 text-textPrimary hover:text-primary bg-surface/50 backdrop-blur-sm transition-all duration-300 flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              View Resume
            </a>
          </div>

          <div className="flex items-center justify-center gap-6">
            <a href="https://github.com/sabhisheksingh" target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile" className="p-3 rounded-full bg-surface/50 border border-borderMuted text-textMuted hover:text-primary hover:border-primary/50 transition-all duration-300 hover:-translate-y-1">
              <GithubIcon size={24} />
            </a>
            <a href="https://www.linkedin.com/in/sabhisheksingh" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile" className="p-3 rounded-full bg-surface/50 border border-borderMuted text-textMuted hover:text-secondary hover:border-secondary/50 transition-all duration-300 hover:-translate-y-1">
              <LinkedinIcon size={24} />
            </a>
            <a href="mailto:sabhisheksingh9839@gmail.com" aria-label="Send Email" className="p-3 rounded-full bg-surface/50 border border-borderMuted text-textMuted hover:text-primary hover:border-primary/50 transition-all duration-300 hover:-translate-y-1">
              <Mail size={24} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

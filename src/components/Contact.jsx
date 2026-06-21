import React from 'react';
import { Mail, Download } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons/BrandIcons';

const Contact = () => {
  const contactLinks = [
    {
      icon: <Mail size={24} />,
      label: 'Email',
      value: 'sabhisheksingh9839@gmail.com',
      href: 'mailto:sabhisheksingh9839@gmail.com',
      hoverColor: 'group-hover:text-primary group-hover:border-primary/50'
    },
    {
      icon: <LinkedinIcon size={24} />,
      label: 'LinkedIn',
      value: 'linkedin.com/in/sabhisheksingh',
      href: 'https://www.linkedin.com/in/sabhisheksingh',
      hoverColor: 'group-hover:text-secondary group-hover:border-secondary/50'
    },
    {
      icon: <GithubIcon size={24} />,
      label: 'GitHub',
      value: 'github.com/sabhisheksingh',
      href: 'https://github.com/sabhisheksingh',
      hoverColor: 'group-hover:text-emerald-400 group-hover:border-emerald-400/50'
    }
  ];

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gradient">Let's Connect</span>
          </h2>
          <p className="text-lg text-textMuted max-w-2xl mx-auto">
            Open to Data Science, ML Engineer, and Analyst roles. Feel free to reach out!
          </p>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {contactLinks.map((link, idx) => (
            <a 
              key={idx}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`glass-card p-6 rounded-2xl flex flex-col items-center justify-center gap-3 group transition-all duration-300 hover:-translate-y-2 ${link.hoverColor}`}
            >
              <div className="text-textMuted transition-colors duration-300 group-hover:text-inherit">
                {link.icon}
              </div>
              <h3 className="font-bold text-textPrimary">{link.label}</h3>
              <p className="text-sm text-textMuted font-mono truncate w-full px-2">{link.value}</p>
            </a>
          ))}
        </div>

        <a 
          href="https://drive.google.com/file/d/1ZXEs831034G8uFCLIptdQX7XObWTQwVm/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View Resume"
          className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold text-lg hover:shadow-[0_0_30px_rgba(99,102,241,0.4)] transition-all duration-300 hover:-translate-y-1"
        >
          View Resume
        </a>
      </div>
    </section>
  );
};

export default Contact;

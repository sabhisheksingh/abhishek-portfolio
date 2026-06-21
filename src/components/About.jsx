import React from 'react';
import { GraduationCap, Award, Target, LayoutGrid } from 'lucide-react';

const About = () => {
  const stats = [
    {
      icon: <GraduationCap size={24} className="text-primary" />,
      label: 'Graduating',
      value: 'June 2026',
    },
    {
      icon: <Award size={24} className="text-secondary" />,
      label: 'CGPA',
      value: '7.4 / 10',
    },
    {
      icon: <Target size={24} className="text-emerald-400" />,
      label: 'ML Accuracy',
      value: '85%+',
    },
    {
      icon: <LayoutGrid size={24} className="text-amber-400" />,
      label: 'Projects',
      value: '4+ Built',
    },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gradient">About Me</span>
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Bio Section */}
          <div className="space-y-6 text-lg text-textMuted leading-relaxed">
            <p>
              I'm a Computer Science Engineering Graduate with a strong foundation in Data Science, Machine Learning, Analytics, and Full-Stack Development. I enjoy building intelligent systems that transform raw data into meaningful business insights and scalable software solutions.
            </p>
            <p>
              I'm actively seeking roles as a <strong className="text-textPrimary font-medium">Data Science Analyst</strong>, <strong className="text-textPrimary font-medium">ML Engineer</strong>, <strong className="text-textPrimary font-medium">Data Analyst</strong>, <strong className="text-textPrimary font-medium">Business Analyst</strong>, or <strong className="text-textPrimary font-medium">Software Development Engineer</strong> where I can contribute to data-driven decision making and robust software architecture from day one.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center text-center group hover:-translate-y-1 transition-all duration-300"
              >
                <div className="mb-4 p-3 rounded-full bg-surface/50 border border-borderMuted group-hover:border-primary/50 transition-colors">
                  {stat.icon}
                </div>
                <h3 className="text-2xl font-bold text-textPrimary mb-1">{stat.value}</h3>
                <p className="text-sm text-textMuted font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

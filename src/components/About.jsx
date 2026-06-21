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
              I'm a final-year Computer Science Engineering student at Buddha Institute of Technology, Gorakhpur, graduating in June 2026 with a CGPA of 7.4. I'm passionate about applying Machine Learning and Data Analytics to solve real business problems — from building a Random Forest price prediction engine with 85%+ accuracy to creating interactive Power BI dashboards that drive operational insights.
            </p>
            <p>
              I'm actively seeking roles as a <strong className="text-textPrimary font-medium">Data Science Analyst</strong>, <strong className="text-textPrimary font-medium">ML Engineer</strong>, or <strong className="text-textPrimary font-medium">Data Analyst</strong> where I can contribute to data-driven decision making from day one.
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

import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: '🐍',
      color: 'text-amber-400',
      bgBorder: 'border-amber-400/20',
      bgHover: 'hover:border-amber-400/50',
      skills: ['Python', 'SQL', 'JavaScript', 'TypeScript', 'C++', 'HTML', 'CSS']
    },
    {
      title: 'Data Science & Machine Learning',
      icon: '📊',
      color: 'text-primary',
      bgBorder: 'border-primary/20',
      bgHover: 'hover:border-primary/50',
      skills: ['Machine Learning', 'Predictive Modeling', 'Statistical Analysis', 'Supervised Learning', 'Unsupervised Learning', 'Random Forest', 'Decision Trees', 'Gradient Boosting', 'Model Validation', 'Data Visualization', 'EDA']
    },
    {
      title: 'Libraries & Frameworks',
      icon: '📦',
      color: 'text-secondary',
      bgBorder: 'border-secondary/20',
      bgHover: 'hover:border-secondary/50',
      skills: ['Pandas', 'NumPy', 'Scikit-Learn', 'FastAPI', 'React.js', 'Node.js', 'Express.js', 'Tailwind CSS']
    },
    {
      title: 'BI & Analytics',
      icon: '📈',
      color: 'text-primary',
      bgBorder: 'border-primary/20',
      bgHover: 'hover:border-primary/50',
      skills: ['Power BI', 'Excel']
    },
    {
      title: 'Databases',
      icon: '🗄️',
      color: 'text-secondary',
      bgBorder: 'border-secondary/20',
      bgHover: 'hover:border-secondary/50',
      skills: ['MongoDB']
    },
    {
      title: 'DevTools',
      icon: '🛠️',
      color: 'text-emerald-400',
      bgBorder: 'border-emerald-400/20',
      bgHover: 'hover:border-emerald-400/50',
      skills: ['Git', 'GitHub', 'VS Code', 'Arduino IDE']
    }
  ];

  return (
    <section id="skills" className="py-24 relative bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gradient">Technical Skills</span>
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <div 
              key={idx} 
              className={`glass-card p-6 rounded-2xl border ${category.bgBorder} ${category.bgHover} transition-colors duration-300`}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{category.icon}</span>
                <h3 className={`text-xl font-bold ${category.color}`}>
                  {category.title}
                </h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIdx) => (
                  <span 
                    key={skillIdx}
                    className="px-3 py-1 rounded-full text-sm font-mono bg-surface border border-borderMuted text-textPrimary shadow-sm hover:border-primary/50 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

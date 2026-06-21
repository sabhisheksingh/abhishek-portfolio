import React from 'react';
import { BookOpen, CheckCircle } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="py-24 relative bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gradient">Education & Certifications</span>
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Education Timeline */}
          <div>
            <h3 className="text-2xl font-bold mb-8 text-textPrimary flex items-center gap-3">
              <BookOpen className="text-primary" />
              Education
            </h3>
            
            <div className="relative border-l border-borderMuted ml-4 space-y-12">
              {/* B.Tech */}
              <div className="relative pl-8">
                <div className="absolute w-4 h-4 bg-primary rounded-full -left-[8.5px] top-1.5 ring-4 ring-background"></div>
                <h4 className="text-xl font-bold text-textPrimary">B.Tech – Computer Science & Engineering</h4>
                <p className="text-primary font-medium mb-1">Buddha Institute of Technology, Gorakhpur (AKTU)</p>
                <div className="flex flex-wrap items-center gap-3 text-sm text-textMuted mb-3 font-mono">
                  <span>2022 – June 2026</span>
                  <span className="w-1 h-1 rounded-full bg-borderMuted"></span>
                  <span className="text-emerald-400 font-bold bg-emerald-400/10 px-2 py-0.5 rounded">CGPA: 7.4</span>
                </div>
              </div>

              {/* 12th */}
              <div className="relative pl-8">
                <div className="absolute w-4 h-4 bg-secondary rounded-full -left-[8.5px] top-1.5 ring-4 ring-background"></div>
                <h4 className="text-xl font-bold text-textPrimary">Intermediate (12th) – UP Board</h4>
                <p className="text-secondary font-medium mb-1">St. Andrews Inter College, Gorakhpur</p>
                <div className="flex flex-wrap items-center gap-3 text-sm text-textMuted font-mono">
                  <span>2022</span>
                  <span className="w-1 h-1 rounded-full bg-borderMuted"></span>
                  <span>59.2%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-2xl font-bold mb-8 text-textPrimary flex items-center gap-3">
              <CheckCircle className="text-emerald-400" />
              Certifications
            </h3>

            <div className="space-y-6">
              {/* Cert 1 */}
              <div className="glass-card p-6 rounded-xl hover:border-emerald-400/30 transition-colors group">
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded bg-emerald-400/10 text-emerald-400 shrink-0">
                    <CheckCircle size={20} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-textPrimary mb-1 group-hover:text-emerald-400 transition-colors">
                      Google IT Support Professional Certificate
                    </h4>
                    <p className="text-sm font-medium text-textMuted mb-2">Coursera</p>
                    <p className="text-sm text-textMuted/80 leading-relaxed">
                      Networking, troubleshooting, IT infrastructure
                    </p>
                  </div>
                </div>
              </div>

              {/* Cert 2 */}
              <div className="glass-card p-6 rounded-xl hover:border-emerald-400/30 transition-colors group">
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded bg-emerald-400/10 text-emerald-400 shrink-0">
                    <CheckCircle size={20} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-textPrimary mb-1 group-hover:text-emerald-400 transition-colors">
                      Introduction to Python Programming
                    </h4>
                    <p className="text-sm font-medium text-textMuted mb-2">Udemy</p>
                    <p className="text-sm text-textMuted/80 leading-relaxed">
                      Core Python: data structures, OOP, functional programming
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;

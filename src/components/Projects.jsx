import React from 'react';
import { ExternalLink, Star } from 'lucide-react';
import { GithubIcon } from './icons/BrandIcons';

const Projects = () => {
  const projects = [
    {
      title: 'Lumière — Women\'s Fashion & Beauty E-Commerce Platform',
      featured: true,
      description: 'A production-ready full-stack e-commerce platform for women\'s fashion, beauty, skincare, and accessories featuring authentication, payments, order management, product management, and admin analytics.',
      highlights: [
        '🛍️ Complete e-commerce ecosystem with customer and admin portals',
        '🔐 JWT Authentication with role-based access control',
        '💳 Razorpay and Stripe payment integration',
        '☁️ Cloudinary image upload and management',
        '❤️ Wishlist, Reviews, Ratings, Coupons, and Order Tracking',
        '📧 Automated email notifications using Nodemailer',
        '📊 Admin Dashboard for products, orders, users, and analytics',
        '🚀 Production deployment architecture using Vercel, Render, and MongoDB Atlas'
      ],
      tech: ['React 18', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'Razorpay', 'Stripe', 'Cloudinary', 'Nodemailer'],
      github: 'https://github.com/sabhisheksingh/lumiere-ecommerce',
      demo: '#'
    },
    {
      title: 'Stay Ready – Intelligent Property Booking Platform',
      featured: true,
      description: 'Full-stack vacation rental platform with ML-powered price prediction.',
      highlights: [
        '🤖 Random Forest price prediction — 85%+ accuracy on real Airbnb dataset',
        '⚙️ FastAPI ML microservice + Express.js REST APIs + MongoDB backend',
        '💳 Razorpay payment gateway + analytics dashboard + interactive maps',
        '🏗️ Scalable 3-tier architecture: Frontend / Backend / ML Service'
      ],
      tech: ['React', 'TypeScript', 'Node.js', 'FastAPI', 'Scikit-Learn', 'MongoDB', 'Tailwind CSS', 'Razorpay'],
      github: 'https://github.com/sabhisheksingh/stay-ready',
      demo: '#'
    },
    {
      title: 'Blinkit Sales Data Analysis Dashboard',
      featured: false,
      description: 'End-to-end data analysis and business intelligence dashboard on Blinkit sales data.',
      highlights: [
        '🧹 Data cleaning, preprocessing, and EDA using Pandas & NumPy',
        '📊 Built interactive Power BI dashboards tracking sales, customer behavior, inventory KPIs',
        '💡 Generated actionable business insights improving operational understanding'
      ],
      tech: ['Python', 'Power BI', 'Pandas', 'NumPy', 'Excel'],
      github: 'https://github.com/sabhisheksingh/blinkit-analysis',
    },
    {
      title: 'Driver Drowsiness Detection System',
      featured: false,
      description: 'Real-time fatigue detection system using computer vision and ML.',
      highlights: [
        '👁️ Image processing pipeline to detect driver fatigue in real time',
        '🚨 Alert mechanism to prevent road accidents',
        '🧠 ML classification model trained on facial landmark data'
      ],
      tech: ['Python', 'OpenCV', 'Machine Learning'],
      github: 'https://github.com/sabhisheksingh/drowsiness-detection',
    },
    {
      title: 'Smart Waste Management & Segregation System',
      featured: false,
      description: 'IoT-based sensor automation system for smart waste segregation.',
      highlights: [
        '🔧 Sensor-based automation for dry/wet waste classification',
        '🌱 Focused on environmental sustainability and waste management education',
        '💡 Demonstrated real-time embedded decision logic using Arduino'
      ],
      tech: ['IoT', 'Arduino', 'Sensors', 'Embedded Systems'],
      github: 'https://github.com/sabhisheksingh/smart-waste',
    }
  ];

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-xl text-textMuted mb-4">Things I've built that actually work</p>
          <div className="w-20 h-1 bg-primary rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div 
              key={idx} 
              className={`glass-card p-8 rounded-2xl flex flex-col h-full group transition-all duration-300 relative overflow-hidden ${
                project.featured 
                  ? 'bg-white border-2 border-primary shadow-[0_10px_40px_rgba(99,102,241,0.15)] hover:shadow-[0_20px_60px_rgba(99,102,241,0.25)] dark:bg-surface/80 dark:border dark:border-primary/50 dark:shadow-[0_0_30px_rgba(99,102,241,0.15)] dark:hover:shadow-[0_0_40px_rgba(99,102,241,0.25)] dark:ring-1 dark:ring-primary/20 md:col-span-2' 
                  : 'hover:-translate-y-2 hover:border-borderMuted/80'
              }`}
            >
              {project.featured && (
                <div className="absolute top-0 right-0">
                  <div className="bg-primary text-white text-xs font-bold px-4 py-1 rounded-bl-lg flex items-center gap-1">
                    <Star size={12} className="fill-current" /> Featured
                  </div>
                </div>
              )}
              
              <h3 className="text-2xl font-bold text-textPrimary mb-3 group-hover:text-primary transition-colors pr-20">
                {project.title}
              </h3>
              
              <p className="text-textMuted mb-6 text-sm">
                {project.description}
              </p>

              <ul className="space-y-3 mb-8 flex-grow">
                {project.highlights.map((highlight, hIdx) => (
                  <li key={hIdx} className="text-sm text-textMuted/90 flex items-start leading-relaxed">
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto">
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, tIdx) => (
                    <span 
                      key={tIdx} 
                      className="px-2.5 py-1 text-xs font-mono rounded bg-secondary/10 text-secondary border border-secondary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <a 
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-textPrimary hover:text-primary transition-colors"
                  >
                    <GithubIcon size={18} />
                    GitHub ↗
                  </a>
                  {project.demo && (
                    <a 
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-textPrimary hover:text-secondary transition-colors"
                    >
                      <ExternalLink size={18} />
                      Live Demo ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

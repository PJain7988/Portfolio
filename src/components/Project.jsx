import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, ArrowRight, Layers } from 'lucide-react';
import ProjectCard from './ProjectCard';

const featuredProjects = [
  {
    imgSrc: '/images/campus-copilot.jpg',
    title: 'CampusCopilot AI — RAG Assistant',
    tags: ['Python', 'Gemini', 'Google ADK', 'React', 'PostgreSQL', 'Vector DB'],
    projectLink: 'https://charact-ai-campus-os.vercel.app/',
    githubLink: 'https://github.com/PJain7988/Campus_Copilot_AI',
    description: 'Source-grounded university RAG assistant with a 3-agent workflow (retrieval, generation, verification) and cited answers.',
    impact: '100+ docs indexed · 3-agent pipeline · 100+ query eval set',
    badge: 'Recent'
  },
  {
    imgSrc: '/images/kimi-chat.jpg',
    title: 'KimiChat — Real-Time Platform',
    tags: ['MERN', 'Socket.IO', 'OAuth', 'JWT', 'Tailwind CSS'],
    projectLink: 'https://kimi-chat-app.vercel.app/',
    githubLink: 'https://github.com/PJain7988/KimiChat_App',
    description: 'Real-time social platform with messaging, AI chat, and media sharing secured with Google OAuth, JWT, bcrypt, and RBAC.',
    impact: '5+ core features · 100+ concurrent connections · OAuth + RBAC',
    badge: 'Featured'
  },
  {
    imgSrc: '/images/career-karma.jpg',
    title: 'CareerKarma — AI Job Portal',
    tags: ['MERN Stack', 'NLP', 'Redux', 'REST API'],
    projectLink: 'https://career-karma-job-portal.vercel.app/',
    githubLink: 'https://github.com/PJain7988/CareerKarma_Job_Portal',
    description: 'AI job portal featuring an NLP matching engine, Career/HR chatbots, and a student-validated AI resume analyzer.',
    impact: '+30% match relevance · 80% adoption (25+ student testers)',
    badge: 'Featured'
  }
];

const moreProjects = [
  {
    imgSrc: '/images/ecommerce.png',
    title: 'Lumina - E-Commerce Solution',
    tags: ['MERN Stack', 'Redux', 'OAuth', 'TailwindCSS'],
    projectLink: 'https://lumina-ecommerce-mauve.vercel.app/',
    githubLink: 'https://github.com/PJain7988/Lumina_Ecommerce',
    description: 'Feature-rich e-commerce platform with payment integration, cart, and admin dashboard.'
  },
  {
    imgSrc: '/images/omnisync-ai.png',
    title: 'OmniSync AI | Analytics Platform',
    tags: ['MERN Stack', 'NLP', 'ML', 'Computer Vision'],
    projectLink: 'https://omni-sync-ai.vercel.app/',
    githubLink: 'https://github.com/PJain7988/OmniSync-AI',
    description: 'AI-driven business analytics platform utilizing predictive computer vision models.'
  },
  {
    imgSrc: '/images/cognisphere.png',
    title: 'CogniSphere - AI Tutor Dashboard',
    tags: ['React', 'TypeScript', 'Tailwind', 'Framer Motion'],
    projectLink: 'https://cognisphere-ai-personal-tutor-dashboard.vercel.app',
    githubLink: 'https://github.com/PJain7988/CogniSphere_-AI_Personal_Tutor_Dashboard',
    description: 'Personalized AI tutoring interface with study metrics and learning analytics.'
  },
  {
    imgSrc: '/images/aegiscare.png',
    title: 'AegisCare - Healthcare Web App',
    tags: ['React', 'Node.js', 'JWT Auth', 'RBAC'],
    projectLink: 'https://aegis-care-health-care-api.vercel.app',
    githubLink: 'https://github.com/PJain7988/AegisCare_HealthCare_API',
    description: 'Secure digital healthcare platform supporting patient records and role-based access.'
  },
  {
    imgSrc: '/images/scholar-space.png',
    title: 'ScholarSpace - Notes App',
    tags: ['React', 'Local Storage', 'TailwindCSS', 'Vite'],
    projectLink: 'https://scholar-space-nine.vercel.app/',
    githubLink: 'https://github.com/PJain7988/ScholarSpace',
    description: 'Clean student note-taking workspace with instant search and markdown rendering.'
  },
  {
    imgSrc: '/images/fruitables.png',
    title: 'Fruitables - Organic E-Commerce',
    tags: ['React', 'TailwindCSS', 'Vite', 'E-Commerce'],
    projectLink: 'https://fruitables-five.vercel.app/',
    githubLink: 'https://github.com/PJain7988/Fruitables',
    description: 'Organic grocery store with product filtering, responsive cart, and checkout UI.'
  },
  {
    imgSrc: '/images/pixstock.png',
    title: 'PixStock - Free Stock Photo App',
    tags: ['React', 'Pexels API', 'SPA'],
    projectLink: 'https://pixstock-official.vercel.app/',
    githubLink: 'https://github.com/PJain7988',
    description: 'High-performance stock photo search web application powered by the Pexels API.'
  }
];

const totalCount = featuredProjects.length + moreProjects.length;

const Project = () => {
  const [showAll, setShowAll] = useState(false);

  return (
    <section id="project" className="py-20 bg-zinc-950 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Layers size={14} />
            <span>Selected Work</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-3">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Projects</span>
          </h2>
          <p className="text-zinc-400 text-sm md:text-base">
            My top 3 production case studies in RAG, real-time systems, and AI-powered web engineering.
          </p>
        </motion.div>

        {/* Flagship 3 Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project, key) => (
            <ProjectCard
              key={key}
              imgSrc={project.imgSrc}
              title={project.title}
              tags={project.tags}
              projectLink={project.projectLink}
              githubLink={project.githubLink}
              description={project.description}
              impact={project.impact}
              badge={project.badge}
            />
          ))}
        </div>

        {/* Expandable More Projects Grid */}
        <AnimatePresence>
          {showAll && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="pt-10 pb-2 text-center">
                <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">
                  More Engineering Projects ({moreProjects.length})
                </span>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
                {moreProjects.map((project, key) => (
                  <ProjectCard
                    key={key}
                    imgSrc={project.imgSrc}
                    title={project.title}
                    tags={project.tags}
                    projectLink={project.projectLink}
                    githubLink={project.githubLink}
                    description={project.description}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action Controls */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-900 border border-zinc-700 hover:border-cyan-400/60 text-white font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 shadow-lg"
          >
            {showAll ? (
              <>
                <span>Show Featured Only</span>
                <ChevronUp size={16} className="text-cyan-400" />
              </>
            ) : (
              <>
                <span>View All Projects ({totalCount})</span>
                <ChevronDown size={16} className="text-cyan-400" />
              </>
            )}
          </button>

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-zinc-400 hover:text-white text-sm font-medium transition-colors"
          >
            <span>Open Filterable Showcase</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Project;

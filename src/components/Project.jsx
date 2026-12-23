import React from 'react'
import ProjectCard from './ProjectCard';

const projects = [
  {
    imgSrc: '/images/campus-copilot.jpg',
    title: 'CampusCopilot AI - RAG Assistant',
    tags: ['Python', 'Gemini', 'Google ADK', 'React', 'PostgreSQL', 'Vector DB'],
    projectLink: 'https://charact-ai-campus-os.vercel.app/',
    githubLink: 'https://github.com/PJain7988/Campus_Copilot_AI',
    description: 'RAG university assistant over 100+ documents with source-grounded, cited answers and a 3-agent workflow (retrieval, generation, verification).',
    badge: 'Recent'
  },
  {
    imgSrc: '/images/kimi-chat.png',
    title: 'KimiChat - A Chat App',
    tags: ['MERN', 'Socket.IO', 'OAuth', 'JWT', 'TailwindCSS'],
    projectLink: 'https://kimi-chat-app.vercel.app/',
    githubLink: 'https://github.com/PJain7988/KimiChat_App',
    description: 'Real-time social platform with 5+ features (messaging, AI chat, media sharing) for 100+ concurrent connections, secured with Google OAuth, JWT, bcrypt & RBAC.'
  },
  {
    imgSrc: '/images/career-karma.png',
    title: 'CareerKarma - A Job Portal',
    tags: ['MERN Stack', 'NLP', 'Redux', 'REST API'],
    projectLink: 'https://career-karma-job-portal.vercel.app/',
    githubLink: 'https://github.com/PJain7988/CareerKarma_Job_Portal',
    description: 'AI job portal with NLP matching & Career/HR chatbots (+30% relevance), plus an AI resume analyzer reaching 80% adoption across 25+ student testers.'
  },
  {
    imgSrc: '/images/ecommerce.png',
    title: 'Lumina - E-Commerce Solution',
    tags: ['MERN Stack', 'Redux', 'OAuth', 'TailwindCSS'],
    projectLink: 'https://lumina-ecommerce-mauve.vercel.app/',
    githubLink: 'https://github.com/PJain7988/Lumina_Ecommerce'
  },
  {
    imgSrc: '/images/scholar-space.png',
    title: 'ScholarSpace - Notes App',
    tags: ['React', 'Local Storage', 'TailwindCSS', 'Vite'],
    projectLink: 'https://scholar-space-nine.vercel.app/',
    githubLink: 'https://github.com/PJain7988/ScholarSpace'
  },
  {
    imgSrc: '/images/omnisync-ai.png',
    title: 'OmniSync AI | Analytics Platform',
    tags: ['MERN Stack', 'NLP', 'ML', 'Computer Vision'],
    projectLink: 'https://omni-sync-ai.vercel.app/',
    githubLink: 'https://github.com/PJain7988/OmniSync-AI'
  },
  {
    imgSrc: '/images/fruitables.png',
    title: 'Fruitables - Organic E-Commerce',
    tags: ['React', 'TailwindCSS', 'Vite', 'E-Commerce'],
    projectLink: 'https://fruitables-five.vercel.app/',
    githubLink: 'https://github.com/PJain7988/Fruitables'
  },
  {
    imgSrc: '/images/pixstock.png',
    title: 'PixStock - Free Stock Photo App',
    tags: ['React', 'Pexels API', 'SPA'],
    projectLink: 'https://pixstock-official.vercel.app/',
    githubLink: ''
  },
  {
    imgSrc: '/images/aegiscare.png',
    title: 'AegisCare - Healthcare Web App',
    tags: ['React', 'Node.js', 'JWT Auth', 'RBAC'],
    projectLink: 'https://aegis-care-health-care-api.vercel.app',
    githubLink: 'https://github.com/PJain7988/AegisCare_HealthCare_API'
  },
  {
    imgSrc: '/images/cognisphere.png',
    title: 'CogniSphere - AI Tutor Dashboard',
    tags: ['React', 'TypeScript', 'Tailwind', 'Framer Motion'],
    projectLink: 'https://cognisphere-ai-personal-tutor-dashboard.vercel.app',
    githubLink: 'https://github.com/PJain7988/CogniSphere_-AI_Personal_Tutor_Dashboard'
  }
];

const Project = () => {
  return (
    <section
      id="project"
      className="section">
      <div className="container">
        <h2 className="headline-2 mb-8 reveal-up text-center">
          My portfolio highlights
        </h2>
        <div className="grid gap-x-4 gap-y-5 grid-cols-[repeat(auto-fill,_minmax(280px,1fr))]">
          {projects.map(({ imgSrc, title, tags, projectLink, githubLink, description, badge }, key) => (
            <ProjectCard
              key={key}
              imgSrc={imgSrc}
              title={title}
              tags={tags}
              projectLink={projectLink}
              githubLink={githubLink}
              description={description}
              badge={badge}
              classes="reveal-up"
            />
          )
          )}
        </div>
      </div>
    </section>
  )
}

export default Project

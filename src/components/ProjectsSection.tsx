import React, { useRef } from 'react';
import { motion, MotionValue, useScroll, useTransform } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { LiveProjectButton } from './LiveProjectButton';

export interface ProjectItem {
  number: string;
  name: string;
  category: string;
  summary: string;
  techStack: string[];
  col1Images: [string, string];
  col2Image: string;
  liveUrl?: string;
  githubUrl: string;
}

const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    name: 'Finora',
    category: 'AI-Based Personal Finance Assistant',
    summary:
      'Full-stack AI personal finance platform pairing a Next.js/TypeScript frontend and Supabase PostgreSQL (RLS) with a Python Flask ML API (ml_api.py), expense forecasting, Isolation Forest anomaly detection, and 3D WebGL cash-flow visualizations.',
    techStack: [
      'Python',
      'Flask',
      'Scikit-learn',
      'Next.js 14',
      'TypeScript',
      'Supabase',
      'Three.js',
    ],
    col1Images: ['/projects/finora-1.svg', '/projects/finora-2.svg'],
    col2Image: '/projects/finora-3.svg',
    githubUrl: 'https://github.com/sridhivakards/finora-3d',
  },
  {
    number: '02',
    name: 'RetainIQ',
    category: 'SaaS Churn Prediction & Intelligence',
    summary:
      '8-table normalized SQLite/PostgreSQL warehouse tracking 3,200 SaaS accounts with an in-browser sql.js workbench, chronological time-split ML pipeline (0.8681 ROC-AUC), K-Means segmentation, 794 Early Warning Alerts, and Power BI DAX feeds.',
    techStack: [
      'Python',
      'SQL',
      'Scikit-learn',
      'MLP Neural Net',
      'Next.js 14',
      'Power BI (DAX)',
      'sql.js',
    ],
    col1Images: ['/projects/retainiq-1.png', '/projects/retainiq-2.svg'],
    col2Image: '/projects/retainiq-3.svg',
    liveUrl: 'https://retainiq-saas-intelligence.vercel.app',
    githubUrl:
      'https://github.com/sridhivakards/retainiq-saas-intelligence',
  },
  {
    number: '03',
    name: 'VoltAxis Motors',
    category: 'EV Battery Health & RUL Analytics',
    summary:
      'ETL & feature-engineering pipeline over 636 NASA Ames Li-ion discharge cycles, 300-tree RandomForestRegressor models with Leave-One-Battery-Out CV (1.7%-2.9% SOH MAE), 3-sigma anomaly detection, and a 1.51 MB pure-Python Vercel Serverless API.',
    techStack: [
      'Python',
      'Scikit-learn',
      'Pandas',
      'SciPy',
      'Vercel Serverless',
      'MySQL',
      'Supabase',
    ],
    col1Images: ['/projects/voltaxis-1.png', '/projects/voltaxis-2.svg'],
    col2Image: '/projects/voltaxis-3.svg',
    liveUrl: 'https://volt-axis-five.vercel.app',
    githubUrl: 'https://github.com/sridhivakards/volt-axis',
  },
];

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  onSelectProject: (project: ProjectItem) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  totalCards,
  progress,
  onSelectProject,
}) => {
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const rangeStart = index / totalCards;
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div className="h-[85vh] flex items-start justify-center sticky top-24 md:top-32">
      <motion.div
        style={{
          scale,
          top: `${index * 28}px`,
        }}
        className="relative w-full max-w-6xl rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 origin-top"
      >
        {/* Top Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 sm:pb-6">
          <div className="flex items-center gap-4 sm:gap-8">
            <span
              className="font-black leading-none text-[#D7E2EA]"
              style={{ fontSize: 'clamp(3rem, 8vw, 110px)' }}
            >
              {project.number}
            </span>
            <div className="flex flex-col">
              <span className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/60 font-light">
                {project.category}
              </span>
              <h3
                className="font-medium uppercase text-[#D7E2EA] leading-tight"
                style={{ fontSize: 'clamp(1.1rem, 2.4vw, 2.2rem)' }}
              >
                {project.name}
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D7E2EA]/50 text-[#D7E2EA] font-medium uppercase tracking-widest px-5 py-3 text-xs sm:text-sm transition-colors duration-200 hover:bg-[#D7E2EA]/10"
            >
              <Github className="w-4 h-4" /> GitHub
            </a>
            {project.liveUrl ? (
              <LiveProjectButton href={project.liveUrl} />
            ) : (
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base transition-colors duration-200 hover:bg-[#D7E2EA]/10 cursor-pointer"
              >
                Overview <ExternalLink className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Bottom Row: 40% (2 stacked) / 60% (1 tall) */}
        <div
          className="grid grid-cols-1 md:grid-cols-10 gap-3 sm:gap-4 cursor-pointer"
          onClick={() => onSelectProject(project)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectProject(project);
            }
          }}
        >
          <div className="md:col-span-4 flex flex-col gap-3 sm:gap-4">
            <img
              src={project.col1Images[0]}
              alt={`${project.name} preview 1`}
              loading="lazy"
              className="w-full object-cover object-top rounded-[40px] sm:rounded-[50px] md:rounded-[60px] bg-[#161616]"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
            />
            <img
              src={project.col1Images[1]}
              alt={`${project.name} preview 2`}
              loading="lazy"
              className="w-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px] bg-[#161616]"
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
            />
          </div>

          <div className="md:col-span-6">
            <img
              src={project.col2Image}
              alt={`${project.name} showcase`}
              loading="lazy"
              className="w-full h-full min-h-[240px] object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px] bg-[#161616]"
              style={{
                maxHeight:
                  'calc(clamp(130px, 16vw, 230px) + clamp(160px, 22vw, 340px) + 1rem)',
              }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProject,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="relative z-10 bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-24 sm:pb-32"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-16 sm:mb-20 md:mb-24"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      <div ref={containerRef} className="relative">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            totalCards={PROJECTS.length}
            progress={scrollYProgress}
            onSelectProject={onSelectProject}
          />
        ))}
      </div>
    </section>
  );
};

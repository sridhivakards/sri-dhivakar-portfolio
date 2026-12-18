import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, Layers, X } from 'lucide-react';
import type { ProjectItem } from './ProjectsSection';

interface ProjectPreviewModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onContactClick?: () => void;
}

export const ProjectPreviewModal: React.FC<ProjectPreviewModalProps> = ({
  project,
  onClose,
}) => {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={project.name}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-[32px] border-2 border-[#D7E2EA]/40 bg-[#0C0C0C] p-6 sm:p-8 text-[#D7E2EA]"
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-1">
                  <Layers className="w-3.5 h-3.5" />
                  <span>
                    Project {project.number} · {project.category}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tight">
                  {project.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="p-2 rounded-full border border-[#D7E2EA]/30 hover:bg-[#D7E2EA]/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <img
                src={project.col1Images[0]}
                alt={`${project.name} main view`}
                className="w-full h-64 sm:h-72 object-cover object-top rounded-3xl sm:col-span-2"
              />
              <img
                src={project.col1Images[1]}
                alt={`${project.name} detail 1`}
                className="w-full h-48 object-cover rounded-3xl"
              />
              <img
                src={project.col2Image}
                alt={`${project.name} detail 2`}
                className="w-full h-48 object-cover rounded-3xl"
              />
            </div>

            <div className="flex flex-wrap gap-2 mb-5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-3 py-1 rounded-full border border-[#D7E2EA]/20 bg-white/5 text-[#D7E2EA]/80"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#D7E2EA]/15">
              <p className="text-sm text-[#D7E2EA]/75 font-light max-w-xl">
                {project.summary}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/40 px-5 py-2.5 text-xs uppercase tracking-widest font-medium hover:bg-[#D7E2EA]/10 transition-colors"
                >
                  <Github className="w-4 h-4" /> GitHub
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] px-6 py-2.5 text-xs uppercase tracking-widest font-medium hover:bg-[#D7E2EA]/10 transition-colors"
                  >
                    Live Project <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

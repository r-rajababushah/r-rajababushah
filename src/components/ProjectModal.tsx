import React from 'react';
import { Project } from '../types';

interface ProjectModalProps { project: Project | null; onClose: () => void; }

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm p-4 flex items-center justify-center">
      <div role="dialog" aria-modal="true" aria-label={project.title} className="w-full max-w-2xl max-h-[90vh] overflow-auto bg-[#181c24] rounded-2xl border border-[#3d494c] p-6 sm:p-8 shadow-2xl">
        <div className="flex justify-between items-start gap-4">
          <div><p className="text-xs text-[#4fdbc8] uppercase">{project.categoryLabel}</p><h2 className="text-2xl font-bold text-[#dfe2ee] mt-2">{project.title}</h2></div>
          <button onClick={onClose} aria-label="Close modal" className="p-2 text-[#bcc9cd] hover:text-white"><span className="material-symbols-outlined">close</span></button>
        </div>
        <p className="mt-4 leading-relaxed text-[#bcc9cd]">{project.description}</p>
        <h3 className="mt-6 font-semibold text-[#dfe2ee]">Project features</h3>
        <ul className="list-disc pl-5 mt-3 space-y-2 text-[#bcc9cd]">
          {project.architectureDetails?.map(detail => <li key={detail}>{detail}</li>)}
        </ul>
        <div className="flex flex-wrap gap-2 mt-5">{project.techStack.map(tech => <span key={tech} className="px-3 py-1 text-xs rounded bg-[#262a33] text-[#4cd7f6]">{tech}</span>)}</div>
        <div className="flex flex-wrap gap-3 mt-8">
          <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg bg-[#262a33] text-[#4cd7f6]">Browse GitHub repo</a>
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg bg-[#4cd7f6] text-[#00424f]">Visit live website</a>}
        </div>
      </div>
    </div>
  );
};

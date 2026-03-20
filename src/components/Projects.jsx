import React from 'react';
import FadeInSection from './FadeInSection';
import './Projects.css';

const projects = [
  {
    title: "Personal Portfolio Website",
    description: "Apna portfolio React + Vite se scratch se banaya — custom UI, animations, responsive layout.",
    tags: ["React", "Vite", "CSS"],
    status: "In Progress",
    link: "#"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-4 relative z-10 text-white bg-black/50 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto">
        <FadeInSection>
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">Featured Projects</h2>
        </FadeInSection>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <FadeInSection key={index} delay={index * 0.1} className="h-full">
              <div className="project-card bg-gray-900 border border-white/10 rounded-2xl overflow-hidden flex flex-col h-full w-full">
                <div className="project-image h-48 bg-gray-800 flex items-center justify-center relative overflow-hidden">
                  <span className="text-gray-500 font-medium text-sm">Screenshot Placeholder</span>
                  <div className="absolute top-4 right-4 px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-xs font-semibold z-10">
                    {project.status}
                  </div>
                </div>
                <div className="p-8 flex-1 flex flex-col bg-gray-900 z-10">
                  <h3 className="project-title text-2xl font-bold mb-3">{project.title}</h3>
                  <p className="text-gray-400 mb-6 flex-1 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, tIndex) => (
                      <span key={tIndex} className="text-xs font-semibold px-2 py-1 bg-[#1A73E8]/10 text-[#1A73E8] rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a href={project.link} className="project-link inline-flex items-center text-sm font-semibold text-white">
                    View Project <span className="ml-2">→</span>
                  </a>
                </div>
              </div>
            </FadeInSection>
          ))}
          
          <FadeInSection delay={projects.length * 0.1}>
            <div className="bg-gradient-to-br from-gray-900 to-black border border-dashed border-white/20 rounded-2xl p-8 flex flex-col items-center justify-center text-center h-full min-h-[400px]">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">More projects coming soon...</h3>
              <p className="text-gray-500">Actively building. Stay tuned!</p>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
};

export default Projects;

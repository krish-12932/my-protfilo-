import React from 'react';
import FadeInSection from './FadeInSection';
import ScrollStack, { ScrollStackItem } from './ScrollStack/ScrollStack';

const skillCategories = [
  {
    title: "Web Development",
    skills: ["HTML", "CSS", "JavaScript", "React", "Vite"]
  },
  {
    title: "AI & Automation",
    skills: ["Prompt Engineering", "Claude AI", "ChatGPT", "AI Automation"]
  },
  {
    title: "Programming",
    skills: ["Python"]
  },
  {
    title: "Dev Tools",
    skills: ["VS Code", "GitHub", "Vercel", "Netlify"]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-4 relative z-10 text-white">
      <FadeInSection>
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center tracking-tight">My Skills</h2>
      </FadeInSection>
      
      <div className="max-w-4xl mx-auto">
        <ScrollStack
          itemDistance={120}
          itemScale={0.05}
          itemStackDistance={40}
          stackPosition="25%"
          scaleEndPosition="10%"
          baseScale={0.85}
          scaleDuration={0.5}
          blurAmount={3}
        >
          {skillCategories.map((category, index) => (
            <ScrollStackItem key={index}>
              <div className="bg-[#0a0a0a]/80 backdrop-blur-md border border-white/10 rounded-[2.5rem] p-10 md:p-12 shadow-2xl shadow-black/80 transition-all duration-300 hover:border-white/30 hover:bg-[#111111]/85 w-full">
                <h3 className="text-3xl font-semibold mb-8 text-[#1A73E8] tracking-wide">{category.title}</h3>
                <div className="flex flex-wrap gap-4">
                  {category.skills.map((skill, sIndex) => (
                    <span 
                      key={sIndex} 
                      className="px-5 py-3 bg-white/5 border border-white/10 rounded-full text-base font-medium text-gray-300 hover:text-white hover:bg-[#1A73E8] hover:border-[#1A73E8] transition-all duration-300 hover:-translate-y-1 shadow-lg"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </div>
    </section>
  );
};

export default Skills;

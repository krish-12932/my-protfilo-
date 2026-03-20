import React from 'react';
import FadeInSection from './FadeInSection';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 px-4 relative z-10 text-white bg-black/50 backdrop-blur-sm overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
        {/* Placeholder Photo */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring" }}
          className="w-64 h-64 md:w-96 md:h-96 rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 flex items-center justify-center shrink-0 shadow-2xl"
        >
          <span className="text-gray-500 font-medium">Photo Placement</span>
        </motion.div>
        
        {/* Text Content */}
        <div className="flex-1 space-y-6">
          <FadeInSection>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">About Me</h2>
          </FadeInSection>
          
          <FadeInSection delay={0.2}>
            <h3 className="text-2xl text-[#1A73E8] font-semibold italic">
              "I'm not just studying tech — I'm building with it."
            </h3>
          </FadeInSection>
          
          <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
            <FadeInSection delay={0.4}>
              <p>
                Hello! I'm Krish, currently based in Ludhiana. I'm a passionate developer whose journey is driven by an insatiable curiosity for how things work under the hood. 
              </p>
            </FadeInSection>
            <FadeInSection delay={0.6}>
              <p>
                I am currently in my 1st year (2nd semester) of BCA (Bachelor of Computer Applications). While academics provide the foundation, my true learning happens when I'm building real-world projects and exploring new technologies on my own.
              </p>
            </FadeInSection>
            <FadeInSection delay={0.8}>
              <p>
                My ultimate goal is to launch my own AI startup. I'm constantly learning, iterating, and pushing the boundaries of what I can create with code.
              </p>
            </FadeInSection>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

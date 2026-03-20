import React from 'react';
import FadeInSection from './FadeInSection';
import { motion } from 'framer-motion';

const Vision = () => {
  return (
    <section id="vision" className="py-32 px-4 relative z-10 text-white overflow-hidden">
      <FadeInSection className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-8">What I'm Building Towards</h2>
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: "6rem" }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="h-1 bg-[#1A73E8] mx-auto mb-10 rounded-full"
        ></motion.div>
        <p className="text-2xl md:text-3xl font-light text-gray-300 leading-relaxed italic">
           "I'm on a mission to build AI-powered tools that solve real problems — from intelligent chatbots to full automation systems. The startup journey has already begun."
        </p>
      </FadeInSection>
    </section>
  );
};

export default Vision;

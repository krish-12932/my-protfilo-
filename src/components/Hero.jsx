import React from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center items-center text-center px-4 relative z-10 text-white">
      <motion.h1 
        initial={{ opacity: 0, y: 40, filter: 'blur(5px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight"
      >
        Hi, I'm Krish <span className="inline-block hover:animate-bounce cursor-default">👋</span>
      </motion.h1>
      
      <motion.div 
        initial={{ opacity: 0, filter: 'blur(5px)' }}
        animate={{ opacity: 1, filter: 'blur(0px)' }}
        transition={{ duration: 1.0, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="text-xl md:text-3xl text-gray-300 font-medium max-w-3xl mx-auto mb-10 h-16 flex items-center justify-center flex-wrap"
      >
        <span className="text-[#1A73E8] mr-2">I am a</span>
        <TypeAnimation
          sequence={[
            'BCA Student', 1000,
            'AI & Web Dev Enthusiast', 1000,
            'Building the Future with Code', 1000,
            'Future AI Startup Founder', 1000,
          ]}
          wrapper="span"
          speed={50}
          className="text-white font-bold"
          repeat={Infinity}
        />
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 30, filter: 'blur(5px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 1.0, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col sm:flex-row gap-5 mt-4"
      >
        <motion.a 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          href="#projects" 
          className="px-8 py-4 bg-[#1A73E8] text-white font-semibold rounded-full transition-all duration-300 hover:bg-[#1557b0] hover:shadow-[0_8px_20px_rgba(26,115,232,0.4)]"
        >
          View My Work
        </motion.a>
        <motion.a 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          href="#contact" 
          className="px-8 py-4 border border-white/20 text-white font-semibold rounded-full transition-all duration-300 hover:border-white/60 hover:bg-white/5"
        >
          Let's Connect
        </motion.a>
      </motion.div>
    </section>
  );
};

export default Hero;

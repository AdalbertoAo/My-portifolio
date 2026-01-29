
import React from 'react';
import { ContentData } from '../types';
import { Icon } from './icons';
import { motion } from 'framer-motion';

interface HeaderProps {
  content: ContentData['header'];
}

const Header: React.FC<HeaderProps> = ({ content }) => {
  return (
    <motion.header 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center text-center pt-10"
    >
      <div className="relative mb-8">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="relative"
        >
          <img 
            src="/pfp.png" 
            alt={content.name} 
            className="w-36 h-36 rounded-full border-4 border-accent shadow-2xl object-cover p-1 bg-light-card dark:bg-dark-card" 
          />
          <div className="absolute inset-0 rounded-full border-4 border-accent animate-pulse-slow opacity-30"></div>
        </motion.div>
      </div>
      
      <motion.h1 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-4xl md:text-5xl font-black text-light-text dark:text-white tracking-tight"
      >
        {content.name}
      </motion.h1>
      
      <motion.h2 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-3 text-xl text-accent font-bold uppercase tracking-widest"
      >
        {content.title}
      </motion.h2>
      
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-6 max-w-2xl text-center text-light-text-secondary dark:text-dark-text-secondary leading-relaxed text-lg"
      >
        {content.introduction}
      </motion.p>

      <div className="mt-10 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 w-full justify-center">
        <motion.a 
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          href={content.cvPath} 
          download 
          className="inline-flex items-center justify-center px-8 py-4 bg-accent text-white font-black rounded-2xl shadow-xl hover:bg-accent-hover transition-all duration-300"
        >
          <Icon name="download" className="w-5 h-5 mr-3" />
          {content.buttons.cv}
        </motion.a>
        <motion.a 
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          href={`https://wa.me/${content.contact.whatsapp}`} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="inline-flex items-center justify-center px-8 py-4 bg-light-card dark:bg-dark-card text-light-text dark:text-white font-black rounded-2xl shadow-xl border border-transparent hover:border-accent transition-all duration-300"
        >
          <Icon name="phone" className="w-5 h-5 mr-3 text-accent" />
          {content.buttons.contact}
        </motion.a>
      </div>
    </motion.header>
  );
};

export default Header;

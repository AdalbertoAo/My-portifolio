
import React, { useState } from 'react';
import { ContentData } from '../types';
import { Icon } from './icons';
import { motion } from 'framer-motion';

interface FooterProps {
  content: ContentData['footer'];
  headerContent: ContentData['header'];
}

const Footer: React.FC<FooterProps> = ({ content, headerContent }) => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(headerContent.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="mt-24 pb-12 border-t border-gray-200 dark:border-white/5 pt-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start mb-16">
        {/* Coluna 1: Localização */}
        <div className="space-y-4">
          <h4 className="text-accent font-black uppercase tracking-widest text-sm">Localização</h4>
          <div className="flex items-center gap-3 text-light-text-secondary dark:text-dark-text-secondary">
            <div className="p-3 bg-accent/10 rounded-xl text-accent">
              <Icon name="map-pin" className="w-5 h-5" />
            </div>
            <span className="font-medium">{headerContent.contact.location}</span>
          </div>
        </div>

        {/* Coluna 2: Redes Sociais */}
        <div className="space-y-6 text-center md:text-left">
          <h4 className="text-accent font-black uppercase tracking-widest text-sm">Redes Sociais</h4>
          <div className="flex justify-center md:justify-start gap-4">
            <motion.a 
              whileHover={{ y: -5, scale: 1.1 }}
              href={headerContent.socials.linkedin} 
              target="_blank" 
              className="p-4 bg-light-card dark:bg-dark-card rounded-2xl shadow-lg hover:text-accent transition-colors"
            >
              <Icon name="linkedin" className="w-6 h-6" />
            </motion.a>
            <motion.a 
              whileHover={{ y: -5, scale: 1.1 }}
              href={headerContent.socials.github} 
              target="_blank" 
              className="p-4 bg-light-card dark:bg-dark-card rounded-2xl shadow-lg hover:text-accent transition-colors"
            >
              <Icon name="github" className="w-6 h-6" />
            </motion.a>
            <motion.a 
              whileHover={{ y: -5, scale: 1.1 }}
              href={headerContent.contact.personalWebsite} 
              target="_blank" 
              className="p-4 bg-light-card dark:bg-dark-card rounded-2xl shadow-lg hover:text-accent transition-colors"
            >
              <Icon name="link" className="w-6 h-6" />
            </motion.a>
          </div>
        </div>

        {/* Coluna 3: Email */}
        <div className="space-y-4 md:text-right">
          <h4 className="text-accent font-black uppercase tracking-widest text-sm">Contato Direto</h4>
          <button 
            onClick={copyEmail}
            className="group relative flex flex-col md:items-end w-full"
          >
            <div className="flex items-center gap-3 text-light-text-secondary dark:text-dark-text-secondary hover:text-accent transition-colors">
              <span className="font-mono text-sm md:text-base">{headerContent.contact.email}</span>
              <div className="p-3 bg-accent/10 rounded-xl text-accent">
                <Icon name="mail" className="w-5 h-5" />
              </div>
            </div>
            {copied && (
              <motion.span 
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: -5 }}
                className="absolute -bottom-8 right-0 text-xs bg-accent text-white px-3 py-1 rounded-full shadow-lg"
              >
                E-mail copiado!
              </motion.span>
            )}
          </button>
        </div>
      </div>

      <div className="pt-8 border-t border-gray-200 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary font-medium">
          {content.copyright}
        </p>
        <div className="flex gap-4 text-xs font-bold uppercase tracking-widest text-accent opacity-50">
          <span>Design & Dev</span>
          <span>•</span>
          <span>2024</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

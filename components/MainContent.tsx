
import React, { useState } from 'react';
import { ContentData, Project, Skill, Experience, Education, LanguageInfo, CategorizedSkills, UxDesign } from '../types';
import { Icon } from './icons';
import { motion, AnimatePresence } from 'framer-motion';

interface MainContentProps {
  content: ContentData['main'];
  projects: Project[];
  uxDesigns: UxDesign[];
  skills: CategorizedSkills;
  experience: Experience[];
  education: Education[];
  languages: LanguageInfo[];
}

type Tab = 'portfolio' | 'uxDesign' | 'skills' | 'about';

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => (
    <motion.div 
      variants={cardVariants}
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-lg shadow-lg bg-light-card dark:bg-dark-card border border-transparent dark:border-white/5"
    >
        <img src={project.image} alt={project.title} className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105" />
        
        <div className="absolute top-2 left-2 flex flex-col items-start gap-1.5 z-10">
            <span className="text-xs font-semibold bg-accent text-white px-2 py-0.5 rounded-full shadow-md">{project.type}</span>
            {project.status && (
                <span className="text-xs font-semibold bg-secondary-accent text-white px-2 py-0.5 rounded-full shadow-md">{project.status}</span>
            )}
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-4 flex flex-col justify-end translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <h3 className="text-lg font-semibold text-white mb-1">{project.title}</h3>
            <p className="text-sm text-gray-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300 line-clamp-2">{project.description}</p>
        </div>
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex space-x-2">
            <motion.a whileHover={{ scale: 1.2 }} href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-accent transition-all">
                <Icon name="github" className="w-5 h-5" />
            </motion.a>
            <motion.a whileHover={{ scale: 1.2 }} href={project.previewUrl} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-accent transition-all">
                <Icon name="link" className="w-5 h-5" />
            </motion.a>
        </div>
         <div className="absolute inset-x-0 bottom-0 h-1 bg-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
    </motion.div>
);

const UxDesignCard: React.FC<{ design: UxDesign }> = ({ design }) => (
    <motion.div 
      variants={cardVariants}
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-lg shadow-lg bg-light-card dark:bg-dark-card border border-transparent dark:border-white/5"
    >
        <img src={design.image} alt={design.title} className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-4 flex flex-col justify-end translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <h3 className="text-lg font-semibold text-white mb-1">{design.title}</h3>
            <p className="text-sm text-gray-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300">{design.description}</p>
        </div>
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <motion.a whileHover={{ scale: 1.2 }} href={design.figmaUrl} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-[#a259ff] transition-all">
                <Icon name="figma" className="w-5 h-5" />
            </motion.a>
        </div>
         <div className="absolute inset-x-0 bottom-0 h-1 bg-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
    </motion.div>
);

const SkillBadge: React.FC<{ skill: Skill }> = ({ skill }) => (
    <motion.div 
      variants={cardVariants}
      whileHover={{ scale: 1.1, rotate: 3 }}
      className="bg-light-card dark:bg-dark-card p-4 rounded-xl shadow-md flex flex-col items-center justify-center gap-2 text-center transition-all cursor-pointer border border-transparent hover:border-accent hover:shadow-accent/20"
    >
        <Icon name={skill.icon} className="w-10 h-10"/>
        <p className="font-semibold text-light-text dark:text-white text-xs mt-1">{skill.name}</p>
    </motion.div>
);

const SectionWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    transition={{ duration: 0.4 }}
  >
    {children}
  </motion.div>
);

const AboutSection: React.FC<{ content: ContentData['main']['about'] }> = ({ content }) => (
    <div className="bg-light-card dark:bg-dark-card p-8 rounded-2xl shadow-lg text-left border border-transparent dark:border-white/5">
        <h3 className="text-2xl font-bold mb-4 text-light-text dark:text-white">{content.title}</h3>
        <p className="text-light-text-secondary dark:text-dark-text-secondary leading-relaxed">{content.p1}</p>
    </div>
);

const MainContent: React.FC<MainContentProps> = ({ content, projects, uxDesigns, skills, experience, education, languages }) => {
  const [activeTab, setActiveTab] = useState<Tab>('about');

  const renderContent = () => {
    switch (activeTab) {
      case 'portfolio':
        return (
          <SectionWrapper>
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {projects.map(p => <ProjectCard key={p.id} project={p} />)}
            </motion.div>
          </SectionWrapper>
        );
      case 'uxDesign':
        return (
          <SectionWrapper>
            <h3 className="text-3xl font-bold text-center mb-12 text-light-text dark:text-white">{content.uxDesign.title}</h3>
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {uxDesigns.map(design => <UxDesignCard key={design.id} design={design} />)}
            </motion.div>
          </SectionWrapper>
        );
      case 'skills':
         return (
          <SectionWrapper>
            <div className="bg-light-card dark:bg-dark-card p-8 rounded-2xl shadow-lg space-y-12 border border-transparent dark:border-white/5">
                <h3 className="text-3xl font-bold text-center text-light-text dark:text-white">{content.skills.title}</h3>
                {Object.entries(skills).map(([category, skillList]) => (
                    <div key={category}>
                        <h4 className="text-lg font-bold mb-6 text-accent uppercase tracking-wider">{content.skills.categories[category as keyof typeof content.skills.categories]}</h4>
                        <motion.div 
                          initial="hidden"
                          whileInView="visible"
                          viewport={{ once: true }}
                          variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
                          className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4"
                        >
                            {skillList.map(skill => <SkillBadge key={skill.id} skill={skill} />)}
                        </motion.div>
                    </div>
                ))}
            </div>
          </SectionWrapper>
         );
      case 'about':
        return (
            <SectionWrapper>
                <div className="space-y-12">
                    <AboutSection content={content.about} />
                    
                    <div className="mt-8">
                        <h3 className="text-2xl font-bold mb-6 text-light-text dark:text-white">{content.experience.title}</h3>
                        <div className="space-y-6">
                            {experience.map((exp, idx) => (
                                <motion.div 
                                  key={exp.id}
                                  initial={{ opacity: 0, y: 20 }}
                                  whileInView={{ opacity: 1, y: 0 }}
                                  viewport={{ once: true }}
                                  transition={{ delay: idx * 0.1 }}
                                  className="bg-light-card dark:bg-dark-card p-6 rounded-2xl shadow-lg flex gap-4 border border-transparent dark:border-white/5"
                                >
                                    <div className="text-accent pt-1"><Icon name="briefcase" className="w-6 h-6"/></div>
                                    <div className="flex-1">
                                        <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-1">
                                            <h4 className="font-bold text-lg text-light-text dark:text-white">{exp.role} @ {exp.company}</h4>
                                            <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary font-mono bg-accent/10 dark:bg-accent/20 px-2 py-0.5 rounded-full">{exp.period}</p>
                                        </div>
                                        <p className="text-sm text-secondary-accent font-medium mb-3">{exp.type}</p>
                                        <ul className="list-disc list-inside space-y-1 text-sm text-light-text-secondary dark:text-dark-text-secondary">
                                            {exp.description.map((item, index) => <li key={index}>{item}</li>)}
                                        </ul>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-8">
                        <h3 className="text-2xl font-bold mb-6 text-light-text dark:text-white">{content.education.title}</h3>
                        <div className="space-y-6">
                            {education.map((edu, idx) => (
                                <motion.div 
                                  key={edu.id}
                                  initial={{ opacity: 0, y: 20 }}
                                  whileInView={{ opacity: 1, y: 0 }}
                                  viewport={{ once: true }}
                                  transition={{ delay: idx * 0.1 }}
                                  className="bg-light-card dark:bg-dark-card p-6 rounded-2xl shadow-lg flex gap-4 border border-transparent dark:border-white/5"
                                >
                                    <div className="text-accent pt-1"><Icon name="graduation-cap" className="w-6 h-6"/></div>
                                    <div className="flex-1">
                                        <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-1">
                                            <h4 className="font-bold text-lg text-light-text dark:text-white">{edu.course}</h4>
                                             <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary font-mono bg-accent/10 dark:bg-accent/20 px-2 py-0.5 rounded-full">{edu.period}</p>
                                        </div>
                                        <p className="text-sm text-secondary-accent">{edu.institution} - {edu.level}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-8">
                        <h3 className="text-2xl font-bold mb-6 text-center text-light-text dark:text-white">{content.languages.title}</h3>
                        <div className="flex flex-wrap justify-center gap-6">
                            {languages.map((lang, idx) => (
                                <motion.div 
                                  key={lang.name}
                                  initial={{ opacity: 0, scale: 0.9 }}
                                  whileInView={{ opacity: 1, scale: 1 }}
                                  viewport={{ once: true }}
                                  transition={{ delay: idx * 0.1 }}
                                  className="bg-light-card dark:bg-dark-card p-6 rounded-2xl shadow-lg flex flex-col items-center gap-1 border border-transparent dark:border-white/5 min-w-[140px]"
                                >
                                    <p className="text-3xl font-black text-accent">{lang.levelCode}</p>
                                    <p className="font-bold text-light-text dark:text-white">{lang.name}</p>
                                    <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary">{lang.level}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </SectionWrapper>
        );
      default:
        return null;
    }
  };

  return (
    <section className="mt-12 relative">
      <div className="flex justify-center mb-10 bg-gray-200/50 dark:bg-dark-card/50 backdrop-blur-md p-1.5 rounded-2xl shadow-inner w-fit mx-auto flex-wrap gap-1">
        {(['about', 'portfolio', 'uxDesign', 'skills'] as Tab[]).map((tab) => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)} 
            className={`relative px-4 py-2 sm:px-6 rounded-xl font-bold transition-all duration-300 z-10 ${
              activeTab === tab 
                ? 'text-white' 
                : 'text-light-text-secondary dark:text-dark-text-secondary hover:text-accent'
            }`}
          >
            {activeTab === tab && (
              <motion.div 
                layoutId="activeTab"
                className="absolute inset-0 bg-accent rounded-xl shadow-lg -z-10"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            {content.tabs[tab]}
          </button>
        ))}
      </div>
      
      <AnimatePresence mode="wait">
        <div key={activeTab}>
          {renderContent()}
        </div>
      </AnimatePresence>
    </section>
  );
};

export default MainContent;

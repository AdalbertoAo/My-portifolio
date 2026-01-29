import React, { useState, useEffect } from "react";
import { content } from "./constants/content";
import { Language, Theme } from "./types";
import Header from "./components/Header";
import MainContent from "./components/MainContent";
import Footer from "./components/Footer";
import { Icon } from "./components/icons";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== "undefined" && localStorage.theme === "light") {
      return "light";
    }
    return "dark";
  });

  const [language, setLanguage] = useState<Language>("pt");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const root = window.document.documentElement;

    if (theme === "dark") {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  const currentContent = content[language];

  const toggleTheme = () =>
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  const toggleLanguage = () =>
    setLanguage((prev) => (prev === "pt" ? "en" : "pt"));

  return (
    <div className="min-h-screen bg-bg text-text font-sans selection:bg-accent selection:text-white transition-colors duration-500">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-accent origin-left z-[100]"
        style={{ scaleX }}
      />

      {/* Global Controls */}
      <div className="fixed top-6 right-6 flex items-center gap-3 z-50">
        {/* Language Toggle */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleLanguage}
          className="px-4 py-2 bg-card/80 text-text backdrop-blur-md rounded-xl shadow-lg border border-transparent hover:border-accent transition-all text-xs font-black uppercase tracking-widest"
        >
          {language === "pt" ? "EN" : "PT"}
        </motion.button>

        {/* Theme Toggle */}
        <motion.button
          whileHover={{ scale: 1.05, rotate: 15 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleTheme}
          className="p-3 bg-card/80 text-accent backdrop-blur-md rounded-xl shadow-lg border border-transparent hover:border-accent transition-all"
        >
          {theme === "dark" ? (
            <Icon name="sun" className="w-5 h-5" />
          ) : (
            <Icon name="moon" className="w-5 h-5" />
          )}
        </motion.button>
      </div>

      {/* Page Content */}
      <div className="container mx-auto max-w-5xl px-6 py-8 md:py-12 relative">
        <Header content={currentContent.header} />

        <main className="mt-12">
          <MainContent
            content={currentContent.main}
            projects={currentContent.projects}
            uxDesigns={currentContent.uxDesigns}
            skills={currentContent.skills}
            experience={currentContent.experience}
            education={currentContent.education}
            languages={currentContent.languages}
          />
        </main>

        <Footer
          content={currentContent.footer}
          headerContent={currentContent.header}
        />
      </div>

      {/* Back to Top */}
      <AnimatePresence>
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-8 right-8 p-4 bg-accent text-white rounded-2xl shadow-2xl z-40 hover:bg-accent-hover transition-all"
          whileHover={{ y: -5 }}
          whileTap={{ scale: 0.9 }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M5 15l7-7 7 7"
            />
          </svg>
        </motion.button>
      </AnimatePresence>
    </div>
  );
};

export default App;

// import React, { useState, useEffect } from 'react';
// import { content } from './constants/content';
// import { Language, Theme } from './types';
// import Header from './components/Header';
// import MainContent from './components/MainContent';
// import Footer from './components/Footer';
// import { Icon } from './components/icons';
// import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';

// const App: React.FC = () => {
//   const [theme, setTheme] = useState<Theme>(() => {
//     if (typeof window !== 'undefined' && localStorage.theme === 'light') {
//       return 'light';
//     }
//     return 'dark';
//   });

//   const [language, setLanguage] = useState<Language>('pt');
//   const { scrollYProgress } = useScroll();
//   const scaleX = useSpring(scrollYProgress, {
//     stiffness: 100,
//     damping: 30,
//     restDelta: 0.001
//   });

//   useEffect(() => {
//     const root = window.document.documentElement;
//     if (theme === 'dark') {
//       root.classList.add('dark');
//       localStorage.setItem('theme', 'dark');
//     } else {
//       root.classList.remove('dark');
//       localStorage.setItem('theme', 'light');
//     }
//   }, [theme]);

//   const currentContent = content[language];
  
//   const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');
//   const toggleLanguage = () => setLanguage(language === 'pt' ? 'en' : 'pt');

//   return (
//     <div className="min-h-screen font-sans selection:bg-accent selection:text-white transition-colors duration-500">
//       {/* Scroll Progress Bar */}
//       <motion.div 
//         className="fixed top-0 left-0 right-0 h-1 bg-accent origin-left z-[100]"
//         style={{ scaleX }}
//       />

//       {/* Global Controls: Top Right */}
//       <div className="fixed top-6 right-6 flex items-center gap-3 z-50">
//         <motion.button
//           whileHover={{ scale: 1.05 }}
//           whileTap={{ scale: 0.95 }}
//           onClick={toggleLanguage}
//           className="px-4 py-2 bg-light-card/80 dark:bg-dark-card/80 backdrop-blur-md rounded-xl shadow-lg border border-transparent hover:border-accent transition-all text-xs font-black uppercase tracking-widest text-light-text dark:text-white"
//         >
//           {language === 'pt' ? 'EN' : 'PT'}
//         </motion.button>
        
//         <motion.button 
//           whileHover={{ scale: 1.05, rotate: 15 }}
//           whileTap={{ scale: 0.95 }}
//           onClick={toggleTheme} 
//           className="p-3 bg-light-card/80 dark:bg-dark-card/80 backdrop-blur-md rounded-xl shadow-lg border border-transparent hover:border-accent transition-all text-accent"
//         >
//           {theme === 'dark' ? <Icon name="sun" className="w-5 h-5"/> : <Icon name="moon" className="w-5 h-5" />}
//         </motion.button>
//       </div>

//       <div className="container mx-auto max-w-5xl px-6 py-8 md:py-12 relative">
//         <Header content={currentContent.header} />
        
//         <main className="mt-12">
//           <MainContent
//             content={currentContent.main}
//             projects={currentContent.projects}
//             uxDesigns={currentContent.uxDesigns}
//             skills={currentContent.skills}
//             experience={currentContent.experience}
//             education={currentContent.education}
//             languages={currentContent.languages}
//           />
//         </main>
        
//         <Footer 
//           content={currentContent.footer} 
//           headerContent={currentContent.header}
//         />
//       </div>

//       {/* Back to Top */}
//       <AnimatePresence>
//         <motion.button
//           initial={{ opacity: 0, scale: 0 }}
//           animate={{ opacity: 1, scale: 1 }}
//           exit={{ opacity: 0, scale: 0 }}
//           onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
//           className="fixed bottom-8 right-8 p-4 bg-accent text-white rounded-2xl shadow-2xl z-40 hover:bg-accent-hover transition-all"
//           whileHover={{ y: -5 }}
//           whileTap={{ scale: 0.9 }}
//         >
//           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 15l7-7 7 7" />
//           </svg>
//         </motion.button>
//       </AnimatePresence>
//     </div>
//   );
// };

// export default App;


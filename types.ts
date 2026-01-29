export type Theme = 'light' | 'dark';
export type Language = 'en' | 'pt';

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  githubUrl: string;
  previewUrl: string;
  type: 'Front-End' | 'Full-Stack';
  status?: 'In Development' | 'Em Desenvolvimento';
}

export interface UxDesign {
  id: number;
  title: string;
  description: string;
  image: string;
  figmaUrl: string;
}

export interface Skill {
  id: number;
  name:string;
  icon: keyof typeof import('./components/icons').iconMap;
}

export interface CategorizedSkills {
  languages: Skill[];
  frameworks: Skill[];
  libraries: Skill[];
  programs: Skill[];
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string[];
  type: string;
}

export interface Education {
  id: number;
  level: string;
  course: string;
  institution: string;
  period: string;
}

export interface LanguageInfo {
  name: string;
  level: string;
  levelCode: string;
}

export interface ContentData {
  header: {
    name: string;
    title: string;
    introduction: string;
    contact: {
        email: string;
        location: string;
        personalWebsite: string;
        whatsapp: string;
    };
    socials: {
        linkedin: string;
        github: string;
    };
    buttons: {
      cv: string;
      contact: string;
    };
    cvPath: string;
    langToggle: string;
  };
  main: {
    tabs: {
      portfolio: string;
      uxDesign: string;
      skills: string;
      about: string;
    };
    about: {
      title: string;
      p1: string;
    };
     skills: {
      title: string;
      categories: {
        languages: string;
        frameworks: string;
        libraries: string;
        programs: string;
      }
    };
    uxDesign: {
        title: string;
    };
    experience: {
        title: string;
    };
    education: {
        title: string;
    };
    languages: {
        title: string;
    }
  };
  projects: Project[];
  uxDesigns: UxDesign[];
  skills: CategorizedSkills;
  experience: Experience[];
  education: Education[];
  languages: LanguageInfo[];
  footer: {
    copyright: string;
  };
}
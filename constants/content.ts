
import { ContentData, Language } from '../types';

export const content: Record<Language, ContentData> = {
  pt: {
    header: {
      name: "Adalberto Silvestre",
      title: "Desenvolvedor de Software",
      introduction: "Apaixonado por criar interfaces limpas, modernas e funcionais que encantam os usuários.",
      contact: {
          email: "4dalbertosil@gmail.com",
          location: "Patriota, Luanda",
          personalWebsite: "https://github.com/AdalbertoAo",
          whatsapp: "2449333342119"
      },
      socials: {
          linkedin: "https://www.linkedin.com/in/Adalberto-Silvestre",
          github: "https://github.com/AdalbertoAo"
      },
      buttons: {
        cv: "Baixar CV",
        contact: "Contactar-me"
      },
      cvPath: "/adalberto_silvestre_cv_pt.pdf",
      langToggle: 'Switch to English'
    },
    main: {
      tabs: {
        portfolio: "Projetos",
        uxDesign: "UX Design",
        skills: "Habilidades",
        about: "Sobre"
      },
      about: {
        title: "Sobre Mim",
        p1: "Desenvolvedor de Software com foco na criação de experiências de usuário envolventes e de alta performance. Tenho experiência no desenvolvimento de aplicações web responsivas e otimizadas, utilizando tecnologias modernas para entregar soluções eficientes e robustas. Estou sempre em busca de novos desafios para aprimorar minhas habilidades e contribuir para projetos inovadores."
      },
      skills: {
        title: "Minhas Habilidades",
        categories: {
            languages: "Linguagens",
            frameworks: "Frameworks",
            libraries: "Bibliotecas",
            programs: "Programas e Ferramentas"
        }
      },
      uxDesign: {
          title: "Meus Designs de UX/UI"
      },
      experience: {
          title: "Experiência Profissional"
      },
      education: {
          title: "Educação"
      },
      languages: {
          title: "Idiomas"
      }
    },
    projects: [
      { id: 1, title: 'Perfil de Links Sociais', description: 'Uma página de perfil para agregar e compartilhar links sociais, construída com foco no Front-End.', image: 'https://picsum.photos/seed/project1/400/300', githubUrl: 'https://github.com/AdalbertoAo/aptos--social-link-profile', previewUrl: 'https://aptos-social-link-profile.vercel.app/', type: 'Front-End' },
      { id: 2, title: 'Tereza - Landing Page', description: 'Página de destino moderna para um produto de marketing digital. Foco em alta performance e responsividade no Front-End.', image: 'https://picsum.photos/seed/project2/400/300', githubUrl: 'https://github.com/AdalbertoAo/Tereza-landing-page', previewUrl: 'https://tereza-landing-page-mu.vercel.app/', type: 'Front-End' },
      { id: 3, title: 'Codelab Login', description: 'Uma interface de formulário de login simples e elegante. Projeto com foco no Front-End.', image: 'https://picsum.photos/seed/project3/400/300', githubUrl: 'https://github.com/AdalbertoAo/codelab-login', previewUrl: 'https://codelab-login.vercel.app/', type: 'Front-End' },
      { id: 4, title: 'Transgest', description: 'Plataforma Full-Stack para otimizar a gestão no setor de transportes e logística.', image: 'https://picsum.photos/seed/project4/400/300', githubUrl: 'https://github.com/AdalbertoAo', previewUrl: 'https://github.com/AdalbertoAo', type: 'Full-Stack', status: 'Em Desenvolvimento' },
    ],
    uxDesigns: [
      { id: 1, title: 'Design de App de Viagens', description: 'Um conceito de design moderno e intuitivo para um aplicativo de planejamento de viagens.', image: 'https://picsum.photos/seed/ux1/800/600', figmaUrl: 'https://www.figma.com/' },
      { id: 2, title: 'Dashboard Financeiro', description: 'Interface limpa e organizada para um dashboard de análise financeira pessoal.', image: 'https://picsum.photos/seed/ux2/800/600', figmaUrl: 'https://www.figma.com/' },
      { id: 3, title: 'App de Rede Social', description: 'Protótipo de alta fidelidade para um novo aplicativo de rede social focado em eventos.', image: 'https://picsum.photos/seed/ux3/800/600', figmaUrl: 'https://www.figma.com/' },
      { id: 4, title: 'E-commerce de Moda', description: 'Design de interface para uma loja online de moda, com foco na experiência de compra.', image: 'https://picsum.photos/seed/ux4/800/600', figmaUrl: 'https://www.figma.com/' }
    ],
    skills: {
        languages: [
            { id: 1, name: 'JavaScript', icon: 'javascript' },
            { id: 2, name: 'TypeScript', icon: 'typescript' },
            { id: 21, name: 'SQL', icon: 'sql' },
        ],
        frameworks: [
            { id: 3, name: 'Node.JS', icon: 'nodejs' },
            { id: 4, name: 'Express', icon: 'express' },
            { id: 5, name: 'Astro', icon: 'astro' },
            { id: 6, name: 'NestJS', icon: 'nestjs' },
            { id: 7, name: 'Next.js', icon: 'nextjs' },
        ],
        libraries: [
            { id: 8, name: 'ReactJS', icon: 'react' },
            { id: 9, name: 'TailwindCSS', icon: 'tailwind' },
            { id: 10, name: 'Vitest', icon: 'vitest' },
            { id: 11, name: 'Prisma ORM', icon: 'prisma' },
        ],
        programs: [
            { id: 12, name: 'MySQL', icon: 'mysql' },
            { id: 13, name: 'PostgreSQL', icon: 'postgresql' },
            { id: 14, name: 'Figma', icon: 'figma' },
            { id: 15, name: 'Insomnia', icon: 'insomnia' },
            { id: 16, name: 'Git', icon: 'git' },
            { id: 17, name: 'GitHub', icon: 'github' },
            { id: 18, name: 'VS Code', icon: 'vscode' },
            { id: 19, name: 'Vite', icon: 'vite' },
            { id: 20, name: 'Vercel', icon: 'vercel' },
        ]
    },
    experience: [
        { id: 1, role: 'Gestora de Marketing', company: 'Tereza', period: 'Nov - Dez 2024', type: 'Marketing Digital', description: ['O projeto "Tereza - Landing Page" é uma página de destino moderna e otimizada, criada para destacar um produto digital no mercado de marketing.', 'Com foco em alta performance, responsividade e uma experiência fluida, a aplicação foi desenvolvida com Astro, TypeScript e JavaScript, garantindo eficiência e robustez no desenvolvimento.']},
        { id: 2, role: 'Criação de Sistema', company: 'Transjosé', period: 'Dez 2023 - Atual', type: 'Transporte escolar', description: ['Criação de um sistema de gerenciamento de dados e frotas da empresa.', 'O projeto Transgeste é uma plataforma inovadora desenvolvida para otimizar e digitalizar processos de gestão no setor de transportes e logística.']}
    ],
    education: [
        { id: 1, level: 'Ensino Superior', course: 'Informática de Gestão Financeira', institution: 'ISAF', period: '2022 - Andamento'},
        { id: 2, level: 'Ensino Médio', course: 'Informática de Gestão Financeira', institution: 'IPAG', period: '2017 - 2022'}
    ],
    languages: [
        { name: 'Português', level: 'Avançado', levelCode: 'C1' },
        { name: 'Inglês', level: 'Básico', levelCode: 'A2' }
    ],
    footer: {
      copyright: "© Adalberto Silvestre 2024 Todos os direitos reservados"
    }
  },
  en: {
    header: {
      name: "Adalberto Silvestre",
      title: "Software Developer",
      introduction: "Passionate about creating clean, modern, and functional interfaces that delight users.",
      contact: {
          email: "4dalbertosil@gmail.com",
          location: "Patriota, Luanda",
          personalWebsite: "https://github.com/AdalbertoAo",
          whatsapp: "2449333342119"
      },
      socials: {
          linkedin: "https://www.linkedin.com/in/Adalberto-Silvestre",
          github: "https://github.com/AdalbertoAo"
      },
      buttons: {
        cv: "Download CV",
        contact: "Contact Me"
      },
      cvPath: "/adalberto_silvestre_cv_en.pdf",
      langToggle: 'Mudar para Português'
    },
    main: {
      tabs: {
        portfolio: "Projects",
        uxDesign: "UX Design",
        skills: "Skills",
        about: "About"
      },
      about: {
        title: "About Me",
        p1: "Software Developer focused on creating engaging, high-performance user experiences. I have experience developing responsive and optimized web applications, using modern technologies to deliver efficient and robust solutions. I am always looking for new challenges to improve my skills and contribute to innovative projects."
      },
      skills: {
        title: "My Skills",
        categories: {
            languages: "Languages",
            frameworks: "Frameworks",
            libraries: "Libraries",
            programs: "Programs & Tools"
        }
      },
      uxDesign: {
          title: "My UX/UI Designs"
      },
      experience: {
          title: "Work Experience"
      },
      education: {
          title: "Education"
      },
      languages: {
          title: "Languages"
      }
    },
    projects: [
      { id: 1, title: 'Social Link Profile', description: 'A profile page to aggregate and share social links, built with a Front-End focus.', image: 'https://picsum.photos/seed/project1/400/300', githubUrl: 'https://github.com/AdalbertoAo/aptos--social-link-profile', previewUrl: 'https://aptos-social-link-profile.vercel.app/', type: 'Front-End' },
      { id: 2, title: 'Tereza - Landing Page', description: 'A modern and optimized landing page for a digital marketing product. Focus on high performance and responsiveness on the Front-End.', image: 'https://picsum.photos/seed/project2/400/300', githubUrl: 'https://github.com/AdalbertoAo/Tereza-landing-page', previewUrl: 'https://tereza-landing-page-mu.vercel.app/', type: 'Front-End' },
      { id: 3, title: 'Codelab Login', description: 'A simple and elegant login form interface. A Front-End focused project.', image: 'https://picsum.photos/seed/project3/400/300', githubUrl: 'https://github.com/AdalbertoAo/codelab-login', previewUrl: 'https://codelab-login.vercel.app/', type: 'Front-End' },
      { id: 4, title: 'Transgest', description: 'A Full-Stack platform to optimize management in the transport and logistics sector.', image: 'https://picsum.photos/seed/project4/400/300', githubUrl: 'https://github.com/AdalbertoAo', previewUrl: 'https://github.com/AdalbertoAo', type: 'Full-Stack', status: 'In Development' },
    ],
    uxDesigns: [
      { id: 1, title: 'Travel App Design', description: 'A modern and intuitive design concept for a travel planning application.', image: 'https://picsum.photos/seed/ux1/800/600', figmaUrl: 'https://www.figma.com/' },
      { id: 2, title: 'Financial Dashboard', description: 'Clean and organized interface for a personal financial analysis dashboard.', image: 'https://picsum.photos/seed/ux2/800/600', figmaUrl: 'https://www.figma.com/' },
      { id: 3, title: 'Social Network App', description: 'High-fidelity prototype for a new social network application focused on events.', image: 'https://picsum.photos/seed/ux3/800/600', figmaUrl: 'https://www.figma.com/' },
      { id: 4, title: 'Fashion E-commerce', description: 'Interface design for an online fashion store, focusing on the shopping experience.', image: 'https://picsum.photos/seed/ux4/800/600', figmaUrl: 'https://www.figma.com/' }
    ],
    skills: {
        languages: [
            { id: 1, name: 'JavaScript', icon: 'javascript' },
            { id: 2, name: 'TypeScript', icon: 'typescript' },
            { id: 21, name: 'SQL', icon: 'sql' },
        ],
        frameworks: [
            { id: 3, name: 'Node.JS', icon: 'nodejs' },
            { id: 4, name: 'Express', icon: 'express' },
            { id: 5, name: 'Astro', icon: 'astro' },
            { id: 6, name: 'NestJS', icon: 'nestjs' },
            { id: 7, name: 'Next.js', icon: 'nextjs' },
        ],
        libraries: [
            { id: 8, name: 'ReactJS', icon: 'react' },
            { id: 9, name: 'TailwindCSS', icon: 'tailwind' },
            { id: 10, name: 'Vitest', icon: 'vitest' },
            { id: 11, name: 'Prisma ORM', icon: 'prisma' },
        ],
        programs: [
            { id: 12, name: 'MySQL', icon: 'mysql' },
            { id: 13, name: 'PostgreSQL', icon: 'postgresql' },
            { id: 14, name: 'Figma', icon: 'figma' },
            { id: 15, name: 'Insomnia', icon: 'insomnia' },
            { id: 16, name: 'Git', icon: 'git' },
            { id: 17, name: 'GitHub', icon: 'github' },
            { id: 18, name: 'VS Code', icon: 'vscode' },
            { id: 19, name: 'Vite', icon: 'vite' },
            { id: 20, 'name': 'Vercel', icon: 'vercel' },
        ]
    },
    experience: [
        { id: 1, role: 'Marketing Manager', company: 'Tereza', period: 'Nov - Dec 2024', type: 'Digital Marketing', description: ['The "Tereza - Landing Page" project is a modern and optimized landing page created to highlight a digital product in the marketing market.', 'With a focus on high performance, responsiveness, and a fluid experience, the application was developed with Astro, TypeScript, and JavaScript, ensuring efficiency and robustness.']},
        { id: 2, role: 'System Creation', company: 'Transjosé', period: 'Dec 2023 - Present', type: 'School Transport', description: ['Creation of a data and fleet management system for the company.', 'The Transgeste project is an innovative platform developed to optimize and digitize management processes in the transport and logistics sector.']}
    ],
    education: [
        { id: 1, level: 'Higher Education', course: 'Informatics in Financial Management', institution: 'ISAF', period: '2022 - In Progress'},
        { id: 2, level: 'High School', course: 'Informatics in Financial Management', institution: 'IPAG', period: '2017 - 2022'}
    ],
    languages: [
        { name: 'Portuguese', level: 'Advanced', levelCode: 'C1' },
        { name: 'English', level: 'Basic', levelCode: 'A2' }
    ],
    footer: {
      copyright: "© Adalberto Silvestre 2024 All rights reserved"
    }
  }
};
import type { Locale } from '@/types/portfolio';

export interface HomePhotoCard {
  id: number;
  src: string;
  alt: string;
}

export interface HomeCareerLogo {
  src: string;
  alt: string;
}

export interface HomePageData {
  hero: {
    profileAlt: string;
    greeting: string;
    role: string;
    location: string;
    bio: string;
  };
  bentoIntro: string;
  projectsCard: {
    title: string;
    subtitle: string;
    href: string;
    items: { title: string; href: string; imageSrc: string }[];
  };
  aboutCard: {
    title: string;
    subtitle: string;
    href: string;
    cursorLabel: string;
    photos: HomePhotoCard[];
  };
  skillsCard: {
    title: string;
    subtitle: string;
    href: string;
  };
  achievementsCard: {
    title: string;
    subtitle: string;
    href: string;
    items: { src: string; alt: string }[];
  };
  careerCard: {
    title: string;
    subtitle: string;
    href: string;
    logos: HomeCareerLogo[];
  };
  testimonialsCard: {
    title: string;
    subtitle: string;
    href: string;
  };
}

export const HOME_DATA: Record<Locale, HomePageData> = {
  en: {
    hero: {
      profileAlt: 'Ashraf Khan, Full-Stack Developer',
      greeting: "Hi, I'm Ashraf Khan",
      role: 'Full-Stack Developer',
      location: 'Based in Delhi, India',
      bio: 'I build scalable, secure, and high-performance backend systems, from robust REST APIs to efficient database architectures. Java, Spring Boot, and a passion for clean code, system design, and performance.',
    },
    bentoIntro: "Explore everything I've crafted, contributed, and accomplished.",
    projectsCard: {
      title: 'Projects Showcase',
      subtitle: 'A selection of real apps built to solve real problems.',
      href: '/projects',
      items: [
        {
          title: 'FoodHub',
          href: '/projects/foodhub',
          imageSrc: '/assets/projects/besterra-group/1.webp?v=2',
        },
        {
          title: 'MediNex-AI-Health-App',
          href: '/projects/medinex-ai-health-app',
          imageSrc: '/assets/projects/holme/holme-engineering-homepage-desktop.webp?v=2',
        },
        {
          title: 'PDF Banao',
          href: '/projects/pdf-banao',
          imageSrc: '/assets/projects/trainer-os/1.webp?v=2',
        },
        {
          title: 'Click2Play-Game',
          href: '/projects/click2play-game',
          imageSrc: '/assets/projects/cureway/1.webp?v=2',
        },
        {
          title: 'PureHarvest Farms',
          href: '/projects/pureharvest-farms',
          imageSrc: '/assets/projects/devaura/1.webp?v=2',
        },
        {
          title: 'My Portfolio',
          href: '/projects/my-portfolio',
          imageSrc: '/assets/projects/portfolio/1.webp?v=2',
        },
        {
          title: 'GitHub-Analytics',
          href: '/projects/github-analytics',
          imageSrc: '/assets/projects/selectai/1.webp?v=2',
        },
        {
          title: 'StayNest',
          href: '/projects/staynest',
          imageSrc: '/assets/projects/staynest/1.webp?v=2',
        },
      ],
    },
    aboutCard: {
      title: 'About Me',
      subtitle: 'Who I am and what I do.',
      href: '/about',
      cursorLabel: 'Click or drag',
      photos: [
        { id: 2, src: '/assets/images/ashraf-2.webp', alt: 'Ashraf Khan' },
        { id: 3, src: '/assets/images/ashraf-3.webp', alt: 'Ashraf Khan in a dark jacket' },
        { id: 4, src: '/assets/images/ashraf-4.webp', alt: 'Ashraf Khan outdoors in a suit and burgundy tie' },
        { id: 1, src: '/assets/images/ashraf-1.webp', alt: 'Ashraf Khan' },
      ],
    },
    skillsCard: {
      title: 'Skills & Tools',
      subtitle: 'Covering web, frontend, and backend technologies.',
      href: '/about',
    },
    achievementsCard: {
      title: 'Achievements',
      subtitle: 'Milestones from programs, projects, and communities.',
      href: '/achievements',
      items: [
        {
          src: '/assets/achievements/tap-academy-full-stack-development.jpg',
          alt: 'Full Stack Development Internship certificate from Tap Academy',
        },
        {
          src: '/assets/achievements/software-engineer-hackerrank.jpg',
          alt: 'Software Engineer certificate from HackerRank',
        },
        {
          src: '/assets/achievements/problem-solving-hackerrank.jpg',
          alt: 'Problem Solving certificate from HackerRank',
        },
      ],
    },
    careerCard: {
      title: 'Career',
      subtitle: 'My professional journey and work experience.',
      href: '/career',
      logos: [
        { src: '/assets/aboutme/holme-engineering.webp', alt: 'Tap Academy' },
        { src: '/assets/aboutme/shifracenter.webp', alt: 'Shifra Training and Development Center' },
        { src: '/assets/aboutme/gazaskygeeks.webp', alt: 'Coding Shuttle' },
        { src: '/assets/aboutme/university-india.png', alt: 'University of India' },
        { src: '/assets/aboutme/millat-college.png', alt: 'Millat College' },
      ],
    },
    testimonialsCard: {
      title: 'Testimonials',
      subtitle: 'Feedback from clients, mentors, and collaborators.',
      href: '/testimonials',
    },
  },
  ar: {
    hero: {
      profileAlt: 'أشرف خان، مطوّر Full-Stack',
      greeting: 'مرحبًا، أنا أشرف خان',
      role: 'مطور Full-Stack',
      location: 'مقيم في دلهي، الهند',
      bio: 'أبني أنظمة خلفية قابلة للتوسّع وآمنة وعالية الأداء، من واجهات REST API متينة إلى معماريات قواعد بيانات فعّالة. Java وSpring Boot، وشغف بالكود النظيف وتصميم الأنظمة والأداء.',
    },
    bentoIntro: 'استكشف كل ما طوّرته وساهمت فيه وحققته.',
    projectsCard: {
      title: 'معرض المشاريع',
      subtitle: 'مجموعة من التطبيقات الحقيقية التي طُوّرت لحل مشكلات واقعية.',
      href: '/ar/projects',
      items: [
        {
          title: 'FoodHub',
          href: '/ar/projects/foodhub',
          imageSrc: '/assets/projects/besterra-group/1.webp?v=2',
        },
        {
          title: 'MediNex-AI-Health-App',
          href: '/ar/projects/medinex-ai-health-app',
          imageSrc: '/assets/projects/holme/holme-engineering-homepage-desktop.webp?v=2',
        },
        {
          title: 'PDF Banao',
          href: '/ar/projects/pdf-banao',
          imageSrc: '/assets/projects/trainer-os/1.webp?v=2',
        },
        {
          title: 'Click2Play-Game',
          href: '/ar/projects/click2play-game',
          imageSrc: '/assets/projects/cureway/1.webp?v=2',
        },
        {
          title: 'PureHarvest Farms',
          href: '/ar/projects/pureharvest-farms',
          imageSrc: '/assets/projects/devaura/1.webp?v=2',
        },
        {
          title: 'My Portfolio',
          href: '/ar/projects/my-portfolio',
          imageSrc: '/assets/projects/portfolio/1.webp?v=2',
        },
        {
          title: 'GitHub-Analytics',
          href: '/ar/projects/github-analytics',
          imageSrc: '/assets/projects/selectai/1.webp?v=2',
        },
        {
          title: 'StayNest',
          href: '/ar/projects/staynest',
          imageSrc: '/assets/projects/staynest/1.webp?v=2',
        },
      ],
    },
    aboutCard: {
      title: 'من أنا',
      subtitle: 'نبذة عن هويتي المهنية وما أقدّمه.',
      href: '/ar/about',
      cursorLabel: 'انقر أو اسحب',
      photos: [
        { id: 2, src: '/assets/images/ashraf-2.webp', alt: 'أشرف خان مبتسماً بنظارة وقميص داكن' },
        { id: 3, src: '/assets/images/ashraf-3.webp', alt: 'أشرف خان بسترة داكنة' },
        { id: 4, src: '/assets/images/ashraf-4.webp', alt: 'أشرف خان في الهواء الطلق ببدلة وقميص أبيض' },
        { id: 1, src: '/assets/images/ashraf-1.webp', alt: 'أشرف خان يلتقط صورة في مرآة السيارة الجانبية' },
      ],
    },
    skillsCard: {
      title: 'المهارات والأدوات',
      subtitle: 'تشمل تقنيات الويب وFrontend وBackend.',
      href: '/ar/about',
    },
    achievementsCard: {
      title: 'الإنجازات',
      subtitle: 'محطات بارزة من البرامج والمشاريع والمجتمعات.',
      href: '/ar/achievements',
      items: [
        {
          src: '/assets/achievements/tap-academy-full-stack-development.jpg',
          alt: 'Full Stack Development Internship certificate from Tap Academy',
        },
        {
          src: '/assets/achievements/software-engineer-hackerrank.jpg',
          alt: 'Software Engineer certificate from HackerRank',
        },
        {
          src: '/assets/achievements/problem-solving-hackerrank.jpg',
          alt: 'Problem Solving certificate from HackerRank',
        },
      ],
    },
    careerCard: {
      title: 'المسيرة المهنية',
      subtitle: 'رحلتي المهنية وخبراتي العملية.',
      href: '/ar/career',
      logos: [
        { src: '/assets/aboutme/holme-engineering.webp', alt: 'Tap Academy' },
        { src: '/assets/aboutme/shifracenter.webp', alt: 'Shifra Training and Development Center' },
        { src: '/assets/aboutme/gazaskygeeks.webp', alt: 'Coding Shuttle' },
        { src: '/assets/aboutme/university-india.png', alt: 'University of India' },
        { src: '/assets/aboutme/millat-college.png', alt: 'Millat College' },
      ],
    },
    testimonialsCard: {
      title: 'آراء وتوصيات',
      subtitle: 'آراء وتقييمات من العملاء والمرشدين والمتعاونين.',
      href: '/ar/testimonials',
    },
  },
};

import type { Locale, PageMetaData } from '@/types/portfolio';

export type StaticPageKey =
  | 'home'
  | 'about'
  | 'career'
  | 'achievements'
  | 'testimonials'
  | 'contact';

const BASE_URL = 'https://ashrafkhan.live';

const SHARED_KEYWORDS =
  'ashraf khan, ashrafkhan, full-stack developer, java full stack developer, spring boot developer, react.js developer, next.js developer, typescript developer, mysql, postgresql, software engineer, web developer, backend developer, frontend developer, delhi, india';

export function buildSharedHeadJsonLd(locale: Locale): string {
  const isAr = locale === 'ar';
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ImageObject',
        '@id': `${BASE_URL}/#primaryimage`,
        url: `${BASE_URL}/assets/images/profile-ashraf.jpeg`,
        contentUrl: `${BASE_URL}/assets/images/profile-ashraf.jpeg`,
        width: 1200,
        height: 1200,
        caption: 'Ashraf Khan',
      },
      {
        '@type': 'Person',
        '@id': `${BASE_URL}/#person`,
        name: 'Ashraf Khan',
        alternateName: isAr
          ? ['أشرف خان', 'ashrafkhan', 'Ashraf Khan Portfolio']
          : ['ashrafkhan', 'Ashraf Khan Portfolio'],
        url: BASE_URL,
        email: 'ashrafkhan.connect@gmail.com',
        image: { '@id': `${BASE_URL}/#primaryimage` },
        jobTitle: 'Full-Stack Developer',
        description:
          'Portfolio of Ashraf Khan, a Full-Stack Developer specializing in Java, Spring Boot, React.js, Next.js, and MySQL.',
        disambiguatingDescription:
          'Full-stack software developer (Java, Spring Boot, React.js, Next.js) based in Delhi, India.',
        knowsAbout: [
          'Java',
          'Spring Boot',
          'React.js',
          'Next.js',
          'TypeScript',
          'MySQL',
          'PostgreSQL',
          'Tailwind CSS',
          'REST APIs',
        ],
        knowsLanguage: ['English', 'Hindi'],
        worksFor: {
          '@type': 'Organization',
          name: 'Tap Academy',
        },
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: 'University of India',
        },
        homeLocation: {
          '@type': 'Place',
          name: 'Delhi, India',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Delhi',
            addressCountry: 'IN',
          },
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Delhi',
          addressCountry: 'IN',
        },
        sameAs: [
          'https://www.linkedin.com/in/ashraf-khan-code',
          'https://github.com/ashrafkhanlive',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${BASE_URL}/#website`,
        name: 'Ashraf Khan',
        alternateName: isAr
          ? ['Ashraf Khan Portfolio', 'ashrafkhan', 'أشرف خان']
          : ['Ashraf Khan Portfolio', 'ashrafkhan'],
        url: BASE_URL,
        inLanguage: ['en', 'ar'],
        publisher: { '@id': `${BASE_URL}/#person` },
        author: { '@id': `${BASE_URL}/#person` },
      },
    ],
  });
}

function buildWebPageJsonLd(opts: {
  type: 'ProfilePage' | 'AboutPage' | 'WebPage' | 'CollectionPage' | 'ContactPage';
  url: string;
  name: string;
  description: string;
  locale: Locale;
  breadcrumbName?: string;
}): string {
  const isAr = opts.locale === 'ar';
  const homeUrl = isAr ? `${BASE_URL}/ar` : BASE_URL;
  const homeLabel = isAr ? 'الرئيسية' : 'Home';
  const graph: Record<string, unknown>[] = [
    {
      '@type': opts.type,
      '@id': `${opts.url}#webpage`,
      url: opts.url,
      name: opts.name,
      description: opts.description,
      inLanguage: opts.locale,
      isPartOf: { '@id': `${BASE_URL}/#website` },
      ...(opts.breadcrumbName
        ? { breadcrumb: { '@id': `${opts.url}#breadcrumb` } }
        : {}),
      about: { '@id': `${BASE_URL}/#person` },
      ...(opts.type === 'ProfilePage'
        ? { mainEntity: { '@id': `${BASE_URL}/#person` } }
        : {}),
      primaryImageOfPage: { '@id': `${BASE_URL}/#primaryimage` },
    },
  ];

  if (opts.breadcrumbName) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${opts.url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: homeLabel, item: homeUrl },
        {
          '@type': 'ListItem',
          position: 2,
          name: opts.breadcrumbName,
          item: opts.url,
        },
      ],
    });
  }

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}

export const PAGE_META: Record<Locale, Record<StaticPageKey, PageMetaData>> = {
  en: {
    home: {
      title: 'Ashraf Khan: Full-Stack Developer (Java & React.js), Delhi',
      description:
        "Explore Ashraf Khan's full-stack portfolio, featuring Java, Spring Boot, React.js, and Next.js projects, career experience, certifications, and polished web apps from Delhi, India.",
      keywords: SHARED_KEYWORDS,
      canonical: BASE_URL,
      ogTitle: 'Ashraf Khan: Full-Stack Developer (Java & React.js), Delhi',
      ogDescription:
        "Explore Ashraf Khan's full-stack portfolio, featuring Java, Spring Boot, React.js, and Next.js projects, career experience, certifications, and polished web apps from Delhi, India.",
      ogImage: `${BASE_URL}/assets/og/og-main.jpg`,
      ogImageAlt: 'Ashraf Khan',
      ogType: 'website',
      headJsonLd: [buildSharedHeadJsonLd('en')],
      mainJsonLd: [
        buildWebPageJsonLd({
          type: 'ProfilePage',
          url: BASE_URL,
          name: 'Ashraf Khan: Full-Stack Developer (Java & React.js), Delhi',
          description:
            "Explore Ashraf Khan's full-stack portfolio, featuring Java, Spring Boot, React.js, and Next.js projects, career experience, certifications, and polished web apps from Delhi, India.",
          locale: 'en',
        }),
      ],
    },
    about: {
      title: 'About Me | Ashraf Khan',
      description:
        "Learn about Ashraf Khan's full-stack background, Java, Spring Boot, React, and Next.js skills, engineering values, education, and experience building reliable web products.",
      keywords: SHARED_KEYWORDS,
      canonical: `${BASE_URL}/about`,
      ogTitle: 'About Me | Ashraf Khan',
      ogDescription:
        "Learn about Ashraf Khan's full-stack background, Java, Spring Boot, React, and Next.js skills, engineering values, education, and experience building reliable web products.",
      ogImage: `${BASE_URL}/assets/og/og-main.jpg`,
      ogImageAlt: 'Ashraf Khan',
      ogType: 'website',
      headJsonLd: [buildSharedHeadJsonLd('en')],
      mainJsonLd: [
        buildWebPageJsonLd({
          type: 'AboutPage',
          url: `${BASE_URL}/about`,
          name: 'About Me',
          description:
            "Learn about Ashraf Khan's full-stack background, Java, Spring Boot, React, and Next.js skills, engineering values, education, and experience building reliable web products.",
          locale: 'en',
          breadcrumbName: 'About Me',
        }),
      ],
    },
    career: {
      title: 'Career | Ashraf Khan',
      description:
        "Review Ashraf Khan's career timeline, internships, full-stack roles, and education across frontend, backend, and scalable web platforms.",
      keywords: SHARED_KEYWORDS,
      canonical: `${BASE_URL}/career`,
      ogTitle: 'Career | Ashraf Khan',
      ogDescription:
        "Review Ashraf Khan's career timeline, internships, full-stack roles, and education across frontend, backend, and scalable web platforms.",
      ogImage: `${BASE_URL}/assets/og/og-main.jpg`,
      ogImageAlt: 'Ashraf Khan',
      ogType: 'website',
      headJsonLd: [buildSharedHeadJsonLd('en')],
      mainJsonLd: [
        buildWebPageJsonLd({
          type: 'WebPage',
          url: `${BASE_URL}/career`,
          name: 'Career',
          description:
            "Review Ashraf Khan's career timeline, internships, full-stack roles, and education across frontend, backend, and scalable web platforms.",
          locale: 'en',
          breadcrumbName: 'Career',
        }),
      ],
    },
    achievements: {
      title: 'Achievements & Certifications | Ashraf Khan',
      description:
        "Explore Ashraf Khan's certificates, internships, and technical credentials across Java, full-stack development, software engineering, and problem solving.",
      keywords: SHARED_KEYWORDS,
      canonical: `${BASE_URL}/achievements`,
      ogTitle: 'Achievements & Certifications | Ashraf Khan',
      ogDescription:
        "Explore Ashraf Khan's certificates, internships, and technical credentials across Java, full-stack development, software engineering, and problem solving.",
      ogImage: `${BASE_URL}/assets/og/og-main.jpg`,
      ogImageAlt: 'Ashraf Khan',
      ogType: 'website',
      headJsonLd: [buildSharedHeadJsonLd('en')],
      mainJsonLd: [
        buildWebPageJsonLd({
          type: 'CollectionPage',
          url: `${BASE_URL}/achievements`,
          name: 'Achievements & Certifications',
          description:
            "Explore Ashraf Khan's certificates, internships, and technical credentials across Java, full-stack development, software engineering, and problem solving.",
          locale: 'en',
          breadcrumbName: 'Achievements & Certifications',
        }),
      ],
    },
    testimonials: {
      title: 'Testimonials | Ashraf Khan — Java Full Stack Developer',
      description:
        'Feedback from clients, mentors, and collaborators for Ashraf Khan, Java Full Stack Developer specializing in Spring Boot, REST APIs, MySQL, Hibernate/JPA, and React.js.',
      keywords: SHARED_KEYWORDS,
      canonical: `${BASE_URL}/testimonials`,
      ogTitle: 'Testimonials | Ashraf Khan',
      ogDescription:
        'Recommendations from clients, mentors, and collaborators who have worked with Ashraf Khan, a Java & React.js Full-Stack Developer.',
      ogImage: `${BASE_URL}/assets/og/og-main.jpg`,
      ogImageAlt: 'Ashraf Khan',
      ogType: 'website',
      headJsonLd: [buildSharedHeadJsonLd('en')],
      mainJsonLd: [
        buildWebPageJsonLd({
          type: 'WebPage',
          url: `${BASE_URL}/testimonials`,
          name: 'Testimonials',
          description:
            'Feedback from clients, mentors, and collaborators for Ashraf Khan, Java Full Stack Developer.',
          locale: 'en',
          breadcrumbName: 'Testimonials',
        }),
      ],
    },
    contact: {
      title: 'Contact | Ashraf Khan',
      description:
        'Contact Ashraf Khan for full-stack development work, freelance collaborations, hiring opportunities, or project discussions through direct channels.',
      keywords: SHARED_KEYWORDS,
      canonical: `${BASE_URL}/contact`,
      ogTitle: 'Contact | Ashraf Khan',
      ogDescription:
        'Contact Ashraf Khan for full-stack development work, freelance collaborations, hiring opportunities, or project discussions through direct channels.',
      ogImage: `${BASE_URL}/assets/og/og-main.jpg`,
      ogImageAlt: 'Ashraf Khan',
      ogType: 'website',
      headJsonLd: [buildSharedHeadJsonLd('en')],
      mainJsonLd: [
        buildWebPageJsonLd({
          type: 'ContactPage',
          url: `${BASE_URL}/contact`,
          name: 'Contact',
          description:
            'Contact Ashraf Khan for full-stack development work, freelance collaborations, hiring opportunities, or project discussions.',
          locale: 'en',
          breadcrumbName: 'Contact',
        }),
      ],
    },
  },
  ar: {
    home: {
      title: 'أشرف خان: مطوّر Full-Stack (Java و React.js)، دلهي',
      description:
        'استكشف بورتفوليو أشرف خان في تطوير Full-Stack، مع مشاريع Java وSpring Boot وReact.js وخبرة مهنية وشهادات تقنية من دلهي، الهند، وأعمال عملية قابلة للمعاينة.',
      keywords: SHARED_KEYWORDS,
      canonical: `${BASE_URL}/ar`,
      ogTitle: 'أشرف خان: مطوّر Full-Stack (Java و React.js)، دلهي',
      ogDescription:
        'استكشف بورتفوليو أشرف خان في تطوير Full-Stack، مع مشاريع Java وSpring Boot وReact.js وخبرة مهنية وشهادات تقنية من دلهي، الهند، وأعمال عملية قابلة للمعاينة.',
      ogImage: `${BASE_URL}/assets/og/og-main.jpg`,
      ogImageAlt: 'أشرف خان',
      ogType: 'website',
      headJsonLd: [buildSharedHeadJsonLd('ar')],
      mainJsonLd: [
        buildWebPageJsonLd({
          type: 'ProfilePage',
          url: `${BASE_URL}/ar`,
          name: 'أشرف خان: مطوّر Full-Stack (Java و React.js)، دلهي',
          description:
            'استكشف بورتفوليو أشرف خان في تطوير Full-Stack، مع مشاريع Java وSpring Boot وReact.js وخبرة مهنية وشهادات تقنية من دلهي، الهند، وأعمال عملية قابلة للمعاينة.',
          locale: 'ar',
        }),
      ],
    },
    about: {
      title: 'نبذة عني | أشرف خان',
      description:
        'تعرّف على خلفية أشرف خان في تطوير Full-Stack، ومهارات Java وSpring Boot وReact وNext.js، وقيمه الهندسية، وتعليمه، وخبرته في بناء منتجات ويب موثوقة.',
      keywords: SHARED_KEYWORDS,
      canonical: `${BASE_URL}/ar/about`,
      ogTitle: 'نبذة عني | أشرف خان',
      ogDescription:
        'تعرّف على خلفية أشرف خان في تطوير Full-Stack، ومهارات Java وSpring Boot وReact وNext.js، وقيمه الهندسية، وتعليمه، وخبرته في بناء منتجات ويب موثوقة.',
      ogImage: `${BASE_URL}/assets/og/og-main.jpg`,
      ogImageAlt: 'أشرف خان',
      ogType: 'website',
      headJsonLd: [buildSharedHeadJsonLd('ar')],
      mainJsonLd: [
        buildWebPageJsonLd({
          type: 'AboutPage',
          url: `${BASE_URL}/ar/about`,
          name: 'نبذة عني',
          description:
            'تعرّف على خلفية أشرف خان في تطوير Full-Stack، ومهارات Java وSpring Boot وReact وNext.js، وقيمه الهندسية، وتعليمه، وخبرته في بناء منتجات ويب موثوقة.',
          locale: 'ar',
          breadcrumbName: 'نبذة عني',
        }),
      ],
    },
    career: {
      title: 'المسيرة المهنية | أشرف خان',
      description:
        'راجع المسيرة المهنية لأشرف خان، بما في ذلك التدريب المهني وأدوار Full-Stack والخلفيات التعليمية عبر تطوير الواجهات والأنظمة الخلفية.',
      keywords: SHARED_KEYWORDS,
      canonical: `${BASE_URL}/ar/career`,
      ogTitle: 'المسيرة المهنية | أشرف خان',
      ogDescription:
        'راجع المسيرة المهنية لأشرف خان، بما في ذلك التدريب المهني وأدوار Full-Stack والخلفيات التعليمية عبر تطوير الواجهات والأنظمة الخلفية.',
      ogImage: `${BASE_URL}/assets/og/og-main.jpg`,
      ogImageAlt: 'أشرف خان',
      ogType: 'website',
      headJsonLd: [buildSharedHeadJsonLd('ar')],
      mainJsonLd: [
        buildWebPageJsonLd({
          type: 'WebPage',
          url: `${BASE_URL}/ar/career`,
          name: 'المسيرة المهنية',
          description:
            'راجع المسيرة المهنية لأشرف خان، بما في ذلك التدريب المهني وأدوار Full-Stack والخلفيات التعليمية عبر تطوير الواجهات والأنظمة الخلفية.',
          locale: 'ar',
          breadcrumbName: 'المسيرة المهنية',
        }),
      ],
    },
    achievements: {
      title: 'الإنجازات والشهادات | أشرف خان',
      description:
        'استعرض شهادات أشرف خان وتدريباته وأوسمته التقنية في Java وتطوير Full-Stack وهندسة البرمجيات وحل المشكلات.',
      keywords: SHARED_KEYWORDS,
      canonical: `${BASE_URL}/ar/achievements`,
      ogTitle: 'الإنجازات والشهادات | أشرف خان',
      ogDescription:
        'استعرض شهادات أشرف خان وتدريباته وأوسمته التقنية في Java وتطوير Full-Stack وهندسة البرمجيات وحل المشكلات.',
      ogImage: `${BASE_URL}/assets/og/og-main.jpg`,
      ogImageAlt: 'أشرف خان',
      ogType: 'website',
      headJsonLd: [buildSharedHeadJsonLd('ar')],
      mainJsonLd: [
        buildWebPageJsonLd({
          type: 'CollectionPage',
          url: `${BASE_URL}/ar/achievements`,
          name: 'الإنجازات والشهادات',
          description:
            'استعرض شهادات أشرف خان وتدريباته وأوسمته التقنية في Java وتطوير Full-Stack وهندسة البرمجيات وحل المشكلات.',
          locale: 'ar',
          breadcrumbName: 'الإنجازات والشهادات',
        }),
      ],
    },
    testimonials: {
      title: 'آراء وتوصيات | أشرف خان — مطوّر Java Full Stack',
      description:
        'اقرأ آراء وتقييمات العملاء والمرشدين والمتعاونين مع أشرف خان، مطوّر Java وSpring Boot وReact.js.',
      keywords: SHARED_KEYWORDS,
      canonical: `${BASE_URL}/ar/testimonials`,
      ogTitle: 'آراء وتوصيات | أشرف خان',
      ogDescription:
        'اقرأ آراء وتقييمات العملاء والمرشدين والمتعاونين مع أشرف خان، مطوّر Java وSpring Boot وReact.js.',
      ogImage: `${BASE_URL}/assets/og/og-main.jpg`,
      ogImageAlt: 'أشرف خان',
      ogType: 'website',
      headJsonLd: [buildSharedHeadJsonLd('ar')],
      mainJsonLd: [
        buildWebPageJsonLd({
          type: 'WebPage',
          url: `${BASE_URL}/ar/testimonials`,
          name: 'آراء وتوصيات',
          description:
            'اقرأ آراء وتقييمات العملاء والمرشدين والمتعاونين مع أشرف خان، مطوّر Java وSpring Boot وReact.js.',
          locale: 'ar',
          breadcrumbName: 'آراء وتوصيات',
        }),
      ],
    },
    contact: {
      title: 'تواصل معي | أشرف خان',
      description:
        'تواصل مع أشرف خان لأعمال تطوير Full-Stack، أو التعاون الحر، أو فرص التوظيف، أو مناقشة مشروع جديد عبر قنوات موثوقة ومباشرة.',
      keywords: SHARED_KEYWORDS,
      canonical: `${BASE_URL}/ar/contact`,
      ogTitle: 'تواصل معي | أشرف خان',
      ogDescription:
        'تواصل مع أشرف خان لأعمال تطوير Full-Stack، أو التعاون الحر، أو فرص التوظيف، أو مناقشة مشروع جديد عبر قنوات موثوقة ومباشرة.',
      ogImage: `${BASE_URL}/assets/og/og-main.jpg`,
      ogImageAlt: 'أشرف خان',
      ogType: 'website',
      headJsonLd: [buildSharedHeadJsonLd('ar')],
      mainJsonLd: [
        buildWebPageJsonLd({
          type: 'ContactPage',
          url: `${BASE_URL}/ar/contact`,
          name: 'تواصل معي',
          description:
            'تواصل مع أشرف خان لأعمال تطوير Full-Stack، أو التعاون الحر، أو فرص التوظيف، أو مناقشة مشروع جديد عبر قنوات موثوقة ومباشرة.',
          locale: 'ar',
          breadcrumbName: 'تواصل معي',
        }),
      ],
    },
  },
};

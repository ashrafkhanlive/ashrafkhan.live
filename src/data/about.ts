import type { Locale } from '@/types/portfolio';

export interface AboutPageData {
  title: string;
  subtitle: string;
  headline: string;
  paragraphs: string[];
  signoff: string;
  skillsTitle: string;
  skillsSubtitle: string;
}

export const ABOUT_DATA: Record<Locale, AboutPageData> = {
  "en": {
    "title": "About Me",
    "subtitle": "Learn more about my background, skills, and professional experience.",
    "headline": "Full-Stack Developer | Java & React.js | 1+ Years of Experience | Focused on building high-performance web applications.",
    "paragraphs": [
      "I design and develop complete systems, from intuitive, responsive user interfaces to robust backend architectures and clean, efficient APIs. My work emphasizes performance, maintainability, and real-world usability.",
      "Experienced across modern web technologies, I adapt quickly to different stacks while maintaining strong engineering principles and clean code practices.",
      "I'm driven by building fast, reliable, and thoughtfully engineered products, where user experience and system performance go hand in hand.",
      "Best regards,"
    ],
    "signoff": "Ashraf Khan",
    "skillsTitle": "Skills & Tools",
    "skillsSubtitle": "Technologies and tools I use to bring ideas to life."
  },
  "ar": {
    "title": "من أنا",
    "subtitle": "تعرّف أكثر على خلفيتي، مهاراتي، وخبرتي المهنية.",
    "headline": "مطور Full-Stack‏ | Java و React.js | أكثر من سنة خبرة | متخصص في بناء تطبيقات ويب عالية الأداء.",
    "paragraphs": [
      "أصمّم وأطوّر أنظمة متكاملة، من واجهات مستخدم بديهية وسريعة الاستجابة، إلى معماريات Backend متينة وواجهات برمجية نظيفة وفعّالة. يُركّز عملي على الأداء وسهولة الصيانة والقابلية العملية.",
      "أمتلك خبرة واسعة عبر تقنيات الويب الحديثة، وأتكيّف بسرعة مع مختلف البيئات التقنية مع الحفاظ على مبادئ هندسية راسخة وممارسات برمجية نظيفة.",
      "ما يدفعني هو بناء منتجات سريعة وموثوقة ومُهندَسة بعناية، حيث تتكامل تجربة المستخدم مع أداء النظام.",
      "مع خالص التحية،"
    ],
    "signoff": "أشرف خان",
    "skillsTitle": "المهارات والأدوات",
    "skillsSubtitle": "التقنيات والأدوات التي أستخدمها لتحويل الأفكار إلى واقع."
  }
};

import type { Locale, TestimonialItem, TestimonialTopic } from '@/types/portfolio';

export interface TestimonialsPageData {
  heading: string;
  subtitle: string;
  stackLabel: string;
  stack: string[];
  spotlightLabel: string;
  filters: TestimonialTopic[];
  items: TestimonialItem[];
}

export const TESTIMONIALS_DATA: Record<Locale, TestimonialsPageData> = {
  "en": {
    "heading": "What People Say About My Work",
    "subtitle": "Feedback from clients, mentors, and collaborators.",
    "stackLabel": "Stack:",
    "stack": [
      "Java",
      "Spring Boot"
    ],
    "spotlightLabel": "Featured Spotlight ·",
    "filters": [
      {
        "id": "all",
        "label": "All Feedback"
      },
      {
        "id": "backend",
        "label": "Java & Spring Boot"
      },
      {
        "id": "api",
        "label": "REST APIs"
      },
      {
        "id": "frontend",
        "label": "React.js Integration"
      },
      {
        "id": "database",
        "label": "MySQL & JPA"
      },
      {
        "id": "fullstack",
        "label": "Full Stack Delivery"
      },
      {
        "id": "collaboration",
        "label": "Team Collaboration"
      }
    ],
    "items": [
      {
        "id": "spring-boot-backend",
        "topicId": "backend",
        "name": "Rohan Mehta",
        "avatarUrl": "/assets/testimonials/rohan-mehta.jpg?v=2",
        "role": "Senior Technical Architect",
        "companyOrProject": "FinEdge Solutions · Payment Portal",
        "linkedinUrl": "https://www.linkedin.com/",
        "topicLabel": "Java & Spring Boot Backend",
        "feedback": "Ashraf engineered our core Java and Spring Boot services with clean layered architecture, custom exception handling, and JWT security. Service response times stayed consistently under 60ms even under peak load.",
        "relationship": "Client",
        "footerTag": "Java Full Stack",
        "rating": 5
      },
      {
        "id": "rest-api-design",
        "topicId": "api",
        "name": "Priya Nair",
        "avatarUrl": "/assets/testimonials/priya-nair.jpg?v=2",
        "role": "Product Engineering Lead",
        "companyOrProject": "CloudKart Commerce · Order API",
        "linkedinUrl": "https://www.linkedin.com/",
        "topicLabel": "REST API Development",
        "feedback": "From OpenAPI contracts to paginated DTO responses and Bean Validation, Ashraf delivered well-documented REST APIs that our frontend and mobile teams integrated on the first pass without rework.",
        "relationship": "Client",
        "footerTag": "Java Full Stack",
        "rating": 5
      },
      {
        "id": "react-frontend-integration",
        "topicId": "frontend",
        "name": "Daniel Brooks",
        "avatarUrl": "/assets/testimonials/daniel-brooks.jpg?v=2",
        "role": "Frontend Engineering Manager",
        "companyOrProject": "PulseCRM · Analytics Suite",
        "linkedinUrl": "https://www.linkedin.com/",
        "topicLabel": "React.js Frontend Integration",
        "feedback": "Ashraf bridged our React.js and Tailwind CSS interface with Spring Boot endpoints seamlessly. He handled optimistic UI states, loading skeletons, and Framer Motion transitions with great attention to UX.",
        "relationship": "Collaborator",
        "footerTag": "Java Full Stack",
        "rating": 5
      },
      {
        "id": "mysql-jpa-optimization",
        "topicId": "database",
        "name": "Ananya Sharma",
        "avatarUrl": "/assets/testimonials/ananya-sharma.jpg?v=2",
        "role": "Lead Database Engineer",
        "companyOrProject": "MediSync Health · Scheduling App",
        "linkedinUrl": "https://www.linkedin.com/",
        "topicLabel": "MySQL & Hibernate / JPA",
        "feedback": "He redesigned complex Hibernate/JPA entity mappings, eliminated N+1 query bottlenecks, and added composite MySQL indexes that cut our reporting query latency by more than half.",
        "relationship": "Collaborator",
        "footerTag": "Java Full Stack",
        "rating": 5
      },
      {
        "id": "fullstack-project-delivery",
        "topicId": "fullstack",
        "name": "Vikram Rao",
        "avatarUrl": "/assets/testimonials/vikram-rao.jpg?v=2",
        "role": "Full Stack Technical Mentor",
        "companyOrProject": "Tap Academy · Capstone LMS",
        "linkedinUrl": "https://www.linkedin.com/",
        "topicLabel": "Full Stack Project Development",
        "feedback": "During his full-stack capstone, Ashraf took complete ownership from MySQL schema design and Spring Data JPA repositories to a responsive React dashboard—shipping production-ready code ahead of schedule.",
        "relationship": "Mentor",
        "footerTag": "Java Full Stack",
        "rating": 5
      },
      {
        "id": "problem-solving-collaboration",
        "topicId": "collaboration",
        "name": "Sarah Jenkins",
        "avatarUrl": "/assets/testimonials/sarah-jenkins.jpg?v=2",
        "role": "Agile Delivery Lead",
        "companyOrProject": "DevCraft Studio · Sprint Workspace",
        "linkedinUrl": "https://www.linkedin.com/",
        "topicLabel": "Problem Solving & Collaboration",
        "feedback": "Ashraf stays calm when debugging tricky integration bugs, communicates trade-offs clearly during standups, and writes clean, maintainable pull requests that elevate the whole engineering team.",
        "relationship": "Collaborator",
        "footerTag": "Java Full Stack",
        "rating": 5
      }
    ]
  },
  "ar": {
    "heading": "ماذا يقول الناس عن عملي",
    "subtitle": "آراء وتقييمات من العملاء والمرشدين والمتعاونين.",
    "stackLabel": "التقنيات:",
    "stack": [
      "Java",
      "Spring Boot"
    ],
    "spotlightLabel": "توصية مميزة ·",
    "filters": [
      {
        "id": "all",
        "label": "جميع التوصيات"
      },
      {
        "id": "backend",
        "label": "Java و Spring Boot"
      },
      {
        "id": "api",
        "label": "واجهات REST API"
      },
      {
        "id": "frontend",
        "label": "تكامل React.js"
      },
      {
        "id": "database",
        "label": "MySQL و JPA"
      },
      {
        "id": "fullstack",
        "label": "تنفيذ Full Stack"
      },
      {
        "id": "collaboration",
        "label": "العمل الجماعي"
      }
    ],
    "items": [
      {
        "id": "spring-boot-backend",
        "topicId": "backend",
        "name": "روهان ميهتا",
        "avatarUrl": "/assets/testimonials/rohan-mehta.jpg?v=2",
        "role": "مهندس معماري تقني أول",
        "companyOrProject": "FinEdge Solutions · بوابة المدفوعات",
        "linkedinUrl": "https://www.linkedin.com/",
        "topicLabel": "خلفية Java و Spring Boot",
        "feedback": "قام أشرف ببناء خدمات Java و Spring Boot الأساسية ببنية طبقية نظيفة ومعالجة مخصصة للأخطاء وأمان JWT، مع استقرار زمن الاستجابة دون 60ms حتى في أوقات الذروة.",
        "relationship": "عميل",
        "footerTag": "Java Full Stack",
        "rating": 5
      },
      {
        "id": "rest-api-design",
        "topicId": "api",
        "name": "بريا ناير",
        "avatarUrl": "/assets/testimonials/priya-nair.jpg?v=2",
        "role": "قائدة هندسة المنتجات",
        "companyOrProject": "CloudKart Commerce · واجهة الطلبات",
        "linkedinUrl": "https://www.linkedin.com/",
        "topicLabel": "تطوير واجهات REST API",
        "feedback": "من عقود OpenAPI إلى استجابات DTO المقسّمة والتحقق عبر Bean Validation، قدّم أشرف واجهات REST موثّقة بدقة تكاملت معها فرق الويب والجوال من المحاولة الأولى.",
        "relationship": "عميل",
        "footerTag": "Java Full Stack",
        "rating": 5
      },
      {
        "id": "react-frontend-integration",
        "topicId": "frontend",
        "name": "دانيال بروكس",
        "avatarUrl": "/assets/testimonials/daniel-brooks.jpg?v=2",
        "role": "مدير هندسة الواجهات الأمامية",
        "companyOrProject": "PulseCRM · لوحة التحليلات",
        "linkedinUrl": "https://www.linkedin.com/",
        "topicLabel": "تكامل واجهة React.js",
        "feedback": "ربط أشرف واجهة React.js و Tailwind CSS بنقاط نهاية Spring Boot بسلاسة تامة، مع عناية واضحة بحالات التحميل والانتقالات التفاعلية وتجربة المستخدم.",
        "relationship": "متعاون",
        "footerTag": "Java Full Stack",
        "rating": 5
      },
      {
        "id": "mysql-jpa-optimization",
        "topicId": "database",
        "name": "أنانيا شارما",
        "avatarUrl": "/assets/testimonials/ananya-sharma.jpg?v=2",
        "role": "مهندسة قواعد بيانات رئيسية",
        "companyOrProject": "MediSync Health · نظام المواعيد",
        "linkedinUrl": "https://www.linkedin.com/",
        "topicLabel": "MySQL و Hibernate / JPA",
        "feedback": "أعاد تصميم علاقات كيانات Hibernate/JPA المعقدة، وأزال اختناقات استعلامات N+1، وأضاف فهارس MySQL مركبة قلّصت زمن استعلامات التقارير بأكثر من النصف.",
        "relationship": "متعاون",
        "footerTag": "Java Full Stack",
        "rating": 5
      },
      {
        "id": "fullstack-project-delivery",
        "topicId": "fullstack",
        "name": "فيكرام راو",
        "avatarUrl": "/assets/testimonials/vikram-rao.jpg?v=2",
        "role": "مرشد تقني Full Stack",
        "companyOrProject": "Tap Academy · منصة التعلّم",
        "linkedinUrl": "https://www.linkedin.com/",
        "topicLabel": "تطوير مشروع Full Stack متكامل",
        "feedback": "تولى أشرف المشروع التخرجي المتكامل بالكامل بدءاً من تصميم مخطط MySQL ومستودعات Spring Data JPA وصولاً إلى لوحة تحكم React متجاوبة جاهزة للإنتاج قبل الموعد.",
        "relationship": "مرشد",
        "footerTag": "Java Full Stack",
        "rating": 5
      },
      {
        "id": "problem-solving-collaboration",
        "topicId": "collaboration",
        "name": "سارة جينكينز",
        "avatarUrl": "/assets/testimonials/sarah-jenkins.jpg?v=2",
        "role": "قائدة تسليم Agile",
        "companyOrProject": "DevCraft Studio · بيئة العمل",
        "linkedinUrl": "https://www.linkedin.com/",
        "topicLabel": "حل المشكلات والعمل الجماعي",
        "feedback": "يحافظ أشرف على هدوئه عند تتبّع أخطاء التكامل المعقدة، ويوضح الحلول والبدائل بدقة، ويكتب طلبات دمج نظيفة وقابلة للصيانة ترتقي بأداء الفريق كله.",
        "relationship": "متعاون",
        "footerTag": "Java Full Stack",
        "rating": 5
      }
    ]
  }
};

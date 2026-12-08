import type { CareerEntry, EducationEntry, Locale } from '@/types/portfolio';

export interface CareerPageData {
  title: string;
  subtitle: string;
  workExperience: CareerEntry[];
  educationHeading: string;
  educationSubtitle: string;
  education: EducationEntry[];
}

export const CAREER_DATA: Record<Locale, CareerPageData> = {
  "en": {
    "title": "Career",
    "subtitle": "My professional journey, work experience, and educational background.",
    "workExperience": [
      {
        "id": "fullstack-holme-engineering",
        "logoSrc": "/assets/aboutme/holme-engineering.webp",
        "logoAlt": "Tap Academy",
        "role": "Full-Stack Engineer",
        "organization": "Tap Academy",
        "organizationUrl": null,
        "location": "Bengaluru, India",
        "startDate": "Jun 2026",
        "endDate": "Jul 2026",
        "duration": "7 months",
        "employmentType": "Contract",
        "workMode": "Remote"
      },
      {
        "id": "backend-intern-shifra",
        "logoSrc": "/assets/aboutme/shifracenter.webp",
        "logoAlt": "Shifra Training and Development Center",
        "role": "Backend Developer Intern",
        "organization": "Shifra Training and Development Center",
        "organizationUrl": "https://www.instagram.com/code_.center/",
        "location": "Bengaluru, India",
        "startDate": "Jun 2025",
        "endDate": "Sep 2026",
        "duration": "9 months",
        "employmentType": "Internship",
        "workMode": "Remote"
      },
      {
        "id": "programming-trainee-gsg",
        "logoSrc": "/assets/aboutme/gazaskygeeks.webp",
        "logoAlt": "Coding Shuttle",
        "role": "Programming & Algorithms Trainee",
        "organization": "Coding Shuttle",
        "organizationUrl": null,
        "location": "Bengaluru, India",
        "startDate": "Apr 2026",
        "endDate": "Aug 2026",
        "duration": "5 months",
        "employmentType": "Training",
        "workMode": "Remote"
      }
    ],
    "educationHeading": "Education",
    "educationSubtitle": "My academic background and certifications.",
    "education": [
      {
        "logoSrc": "/assets/aboutme/university-india.png",
        "logoAlt": "University of India",
        "institution": "University of India",
        "degree": "BCA. in Software Engineering",
        "field": null,
        "startYear": "2023",
        "endYear": "2026",
        "location": "Delhi, India",
        "gpa": "GPA: 8.5/10.0",
        "chip": {
          "sectionLabel": "Projects",
          "href": "/projects/medinex-ai-health-app",
          "prefix": "Graduation project",
          "label": "MediNex-AI-Health-App"
        }
      },
      {
        "logoSrc": "/assets/aboutme/millat-college.png",
        "logoAlt": "Millat College",
        "institution": "Millat College",
        "degree": "High School",
        "field": "Science Stream",
        "startYear": "2021",
        "endYear": "2023",
        "location": "Bihar, India",
        "gpa": "GPA: 78.5%",
        "chip": null
      }
    ]
  },
  "ar": {
    "title": "المسيرة المهنية",
    "subtitle": "مسيرتي المهنية وخبراتي العملية وخلفيتي التعليمية.",
    "workExperience": [
      {
        "id": "fullstack-tap-academy",
        "logoSrc": "/assets/aboutme/holme-engineering.webp",
        "logoAlt": "Tap Academy",
        "role": "Full-Stack Engineer",
        "organization": "Tap Academy",
        "organizationUrl": null,
        "location": "بنغالورو، الهند",
        "startDate": "يونيو 2026",
        "endDate": "يوليو 2026",
        "duration": "7 أشهر",
        "employmentType": "عقد",
        "workMode": "عن بُعد"
      },
      {
        "id": "backend-intern-shifra",
        "logoSrc": "/assets/aboutme/shifracenter.webp",
        "logoAlt": "Shifra Training and Development Center",
        "role": "Backend Developer Intern",
        "organization": "Shifra Training and Development Center",
        "organizationUrl": "https://www.instagram.com/code_.center/",
        "location": "بنغالورو، الهند",
        "startDate": "يونيو 2025",
        "endDate": "سبتمبر 2026",
        "duration": "سنة و4 أشهر",
        "employmentType": "تدريب عملي",
        "workMode": "عن بُعد"
      },
      {
        "id": "programming-trainee-coding-shuttle",
        "logoSrc": "/assets/aboutme/gazaskygeeks.webp",
        "logoAlt": "Coding Shuttle",
        "role": "Programming & Algorithms Trainee",
        "organization": "Coding Shuttle",
        "organizationUrl": null,
        "location": "بنغالورو، الهند",
        "startDate": "أبريل 2026",
        "endDate": "أغسطس 2026",
        "duration": "5 أشهر",
        "employmentType": "تدريب",
        "workMode": "عن بُعد"
      }
    ],
    "educationHeading": "التعليم",
    "educationSubtitle": "خلفيتي الأكاديمية والشهادات التي حصلت عليها.",
    "education": [
      {
        "logoSrc": "/assets/aboutme/university-india.png",
        "logoAlt": "University of India",
        "institution": "University of India",
        "degree": "BCA. in Software Engineering",
        "field": null,
        "startYear": "2023",
        "endYear": "2026",
        "location": "دلهي، الهند",
        "gpa": "GPA: 8.5/10.0",
        "chip": {
          "sectionLabel": "المشاريع",
          "href": "/ar/projects/medinex-ai-health-app",
          "prefix": "مشروع التخرج",
          "label": "MediNex-AI-Health-App"
        }
      },
      {
        "logoSrc": "/assets/aboutme/millat-college.png",
        "logoAlt": "Millat College",
        "institution": "Millat College",
        "degree": "High School",
        "field": "Science Stream",
        "startYear": "2021",
        "endYear": "2023",
        "location": "بيهار، الهند",
        "gpa": "GPA: 78.5%",
        "chip": null
      }
    ]
  }
};

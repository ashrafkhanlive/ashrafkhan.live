import type { AchievementItem, Locale } from '@/types/portfolio';

export interface AchievementsPageData {
  title: string;
  subtitle: string;
  items: AchievementItem[];
}

export const ACHIEVEMENTS_DATA: Record<Locale, AchievementsPageData> = {
  "en": {
    "title": "Achievements & Certifications",
    "subtitle": "A curated collection of certificates and badges I've earned throughout my professional and academic journey.",
    "items": [
      {
        "id": "full-stack-development-internship",
        "title": "Full Stack Development Internship",
        "organization": "Tap Academy",
        "imageSrc": "/assets/achievements/tap-academy-full-stack-development.jpg",
        "imageAlt": "Full Stack Development Internship certificate from Tap Academy",
        "hoverLabel": "View Credential",
        "badges": [
          "internship",
          "professional"
        ],
        "issuedText": "Issued on July 2026",
        "credentialUrl": "https://drive.google.com/file/d/124DFwEpIq9ipZS-1DK9n3Y3bNjq7xCoZ/view?usp=sharing"
      },
      {
        "id": "software-engineer",
        "title": "Software Engineer",
        "organization": "HackerRank",
        "imageSrc": "/assets/achievements/software-engineer-hackerrank.jpg",
        "imageAlt": "Software Engineer certificate from HackerRank",
        "hoverLabel": "View Certificate",
        "badges": [
          "certificate",
          "programming"
        ],
        "issuedText": "Issued on November 2026",
        "credentialUrl": "https://www.hackerrank.com/certificates/2e527aa835fb"
      },
      {
        "id": "problem-solving",
        "title": "Problem Solving",
        "organization": "HackerRank",
        "imageSrc": "/assets/achievements/problem-solving-hackerrank.jpg",
        "imageAlt": "Problem Solving certificate from HackerRank",
        "hoverLabel": "View Certificate",
        "badges": [
          "certificate",
          "programming"
        ],
        "issuedText": "Issued on November 2026",
        "credentialUrl": "https://www.hackerrank.com/certificates/4883b8e392b9"
      }
    ]
  },
  "ar": {
    "title": "الإنجازات والشهادات",
    "subtitle": "مجموعة مختارة من الشهادات والأوسمة التي حصلت عليها خلال مسيرتي الأكاديمية والمهنية.",
    "items": [
      {
        "id": "full-stack-development-internship",
        "title": "Full Stack Development Internship",
        "organization": "Tap Academy",
        "imageSrc": "/assets/achievements/tap-academy-full-stack-development.jpg",
        "imageAlt": "شهادة Full Stack Development Internship من Tap Academy",
        "hoverLabel": "عرض الشهادة",
        "badges": [
          "internship",
          "professional"
        ],
        "issuedText": "صدرت في يوليو 2026",
        "credentialUrl": "https://drive.google.com/file/d/124DFwEpIq9ipZS-1DK9n3Y3bNjq7xCoZ/view?usp=sharing"
      },
      {
        "id": "software-engineer",
        "title": "Software Engineer",
        "organization": "HackerRank",
        "imageSrc": "/assets/achievements/software-engineer-hackerrank.jpg",
        "imageAlt": "شهادة Software Engineer من HackerRank",
        "hoverLabel": "عرض الشهادة",
        "badges": [
          "certificate",
          "programming"
        ],
        "issuedText": "صدرت في نوفمبر 2026",
        "credentialUrl": "https://www.hackerrank.com/certificates/2e527aa835fb"
      },
      {
        "id": "problem-solving",
        "title": "Problem Solving",
        "organization": "HackerRank",
        "imageSrc": "/assets/achievements/problem-solving-hackerrank.jpg",
        "imageAlt": "شهادة Problem Solving من HackerRank",
        "hoverLabel": "عرض الشهادة",
        "badges": [
          "certificate",
          "programming"
        ],
        "issuedText": "صدرت في نوفمبر 2026",
        "credentialUrl": "https://www.hackerrank.com/certificates/4883b8e392b9"
      }
    ]
  }
};

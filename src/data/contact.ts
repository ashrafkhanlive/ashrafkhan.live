import type { ContactChannel, Locale } from '@/types/portfolio';

export interface ContactPageData {
  title: string;
  subtitle: string;
  form: {
    title: string;
    description: string;
    nameLabel: string;
    emailLabel: string;
    messageLabel: string;
    shortcutSuffix: string;
    submitLabel: string;
    sendingLabel: string;
    validationError: string;
    genericError: string;
    activationTitle: string;
    activationDesc: string;
    savedLocallyTitle: string;
    savedLocallyDesc: string;
    sentTitle: string;
    sentDesc: string;
  };
  testimonialsLinkLabel: string;
  testimonialsHref: string;
  connectHeading: string;
  copiedLabel: string;
  channels: ContactChannel[];
}

export const CONTACT_EMAIL = 'ashrafkhan.connect@gmail.com';
export const CONTACT_PHONE = '+91 93416 80534';

export const CONTACT_DATA: Record<Locale, ContactPageData> = {
  en: {
    title: 'Get in touch',
    subtitle: "I'm currently open to new opportunities and collaborations.",
    form: {
      title: "Let's work together",
      description: 'Tell me about your project. I usually reply within 24 hours.',
      nameLabel: 'Name',
      emailLabel: 'Email',
      messageLabel: 'Message',
      shortcutSuffix: 'to send',
      submitLabel: 'Send message',
      sendingLabel: 'Sending...',
      validationError: 'Please enter your name, a valid email address, and your message.',
      genericError: 'Unable to send your message right now. Please try again.',
      activationTitle: `Activation email sent to ${CONTACT_EMAIL}!`,
      activationDesc:
        'Open your inbox once and click "Activate Form" — after that, every message from this form is delivered directly.',
      savedLocallyTitle: 'Your message was saved locally!',
      savedLocallyDesc:
        'Logged in contact_messages.jsonl (external email relay is unavailable offline).',
      sentTitle: `Your message has been sent directly to ${CONTACT_EMAIL}!`,
      sentDesc: 'Thank you for reaching out. I will reply within 24 hours.',
    },
    testimonialsLinkLabel: 'Read what clients, mentors and teachers say',
    testimonialsHref: '/testimonials',
    connectHeading: 'Or connect with me',
    copiedLabel: 'Copied!',
    channels: [
      {
        id: 'email',
        title: 'Email',
        description: 'Reach out for inquiries or collaboration opportunities.',
        actionPrefix: 'Go to',
        actionLabel: 'Email',
        href: `mailto:${CONTACT_EMAIL}`,
        gradientClass: 'bg-gradient-to-b from-red-700 to-red-900',
        textClass: 'text-red-50',
        buttonBgClass: 'bg-red-200',
        copyAriaLabel: 'Copy email address',
        copyValue: CONTACT_EMAIL,
      },
      {
        id: 'whatsapp',
        title: 'WhatsApp',
        description: 'Message me directly on WhatsApp.',
        actionPrefix: 'Go to',
        actionLabel: 'WhatsApp',
        href: 'https://wa.me/919341680534',
        gradientClass: 'bg-gradient-to-b from-green-600 to-green-800',
        textClass: 'text-green-50',
        buttonBgClass: 'bg-green-200',
        copyAriaLabel: 'Copy phone number',
        copyValue: CONTACT_PHONE,
      },
      {
        id: 'linkedin',
        title: 'LinkedIn',
        description: 'Connect professionally or explore my experience.',
        actionPrefix: 'Go to',
        actionLabel: 'LinkedIn',
        href: 'https://www.linkedin.com/in/ashraf-khan-code',
        gradientClass: 'bg-gradient-to-b from-sky-700 to-sky-900',
        textClass: 'text-sky-50',
        buttonBgClass: 'bg-sky-200',
      },
      {
        id: 'github',
        title: 'GitHub',
        description: 'Browse the source code of my projects.',
        actionPrefix: 'Go to',
        actionLabel: 'GitHub',
        href: 'https://github.com/ashrafkhanlive',
        gradientClass: 'bg-gradient-to-b from-slate-900 to-slate-950',
        textClass: 'text-slate-50',
        buttonBgClass: 'bg-slate-200',
      },
    ],
  },
  ar: {
    title: 'تواصل معي',
    subtitle: 'أنا منفتح حاليًا على فرص العمل والتعاون في مشاريع جديدة.',
    form: {
      title: 'لنعمل معاً',
      description: 'أخبرني عن مشروعك، وعادةً أردّ خلال 24 ساعة.',
      nameLabel: 'الاسم',
      emailLabel: 'البريد الإلكتروني',
      messageLabel: 'الرسالة',
      shortcutSuffix: 'للإرسال',
      submitLabel: 'إرسال',
      sendingLabel: 'جارٍ الإرسال...',
      validationError: 'يرجى إدخال الاسم والبريد الإلكتروني الصحيح والرسالة أولاً.',
      genericError: 'تعذر إرسال الرسالة حالياً. يرجى المحاولة مرة أخرى.',
      activationTitle: `تم إرسال رسالة التفعيل إلى ${CONTACT_EMAIL}.`,
      activationDesc:
        'افتح بريدك الإلكتروني واضغط على رابط التفعيل (Activate Form) مرة واحدة فقط ليتم تسليم جميع الرسائل القادمة مباشرة.',
      savedLocallyTitle: 'تم حفظ رسالتك محلياً بنجاح!',
      savedLocallyDesc:
        'تم تسجيل الرسالة في contact_messages.jsonl لأن خادم البريد غير متاح بدون اتصال.',
      sentTitle: `تم إرسال رسالتك بنجاح إلى ${CONTACT_EMAIL}!`,
      sentDesc: 'شكراً لتواصلك، سأرد عليك قريباً.',
    },
    testimonialsLinkLabel: 'اقرأ آراء وتوصيات من عملتُ معهم',
    testimonialsHref: '/ar/testimonials',
    connectHeading: 'أو تواصل معي عبر',
    copiedLabel: 'تم النسخ!',
    channels: [
      {
        id: 'email',
        title: 'البريد الإلكتروني',
        description: 'تواصل معي للاستفسارات أو فرص التعاون.',
        actionPrefix: 'اذهب إلى',
        actionLabel: 'البريد',
        href: `mailto:${CONTACT_EMAIL}`,
        gradientClass: 'bg-gradient-to-b from-red-700 to-red-900',
        textClass: 'text-red-50',
        buttonBgClass: 'bg-red-200',
        copyAriaLabel: 'نسخ البريد الإلكتروني',
        copyValue: CONTACT_EMAIL,
      },
      {
        id: 'whatsapp',
        title: 'واتساب',
        description: 'أرسل لي رسالة مباشرة عبر واتساب.',
        actionPrefix: 'اذهب إلى',
        actionLabel: 'واتساب',
        href: 'https://wa.me/919341680534',
        gradientClass: 'bg-gradient-to-b from-green-600 to-green-800',
        textClass: 'text-green-50',
        buttonBgClass: 'bg-green-200',
        copyAriaLabel: 'نسخ رقم الهاتف',
        copyValue: CONTACT_PHONE,
      },
      {
        id: 'linkedin',
        title: 'لينكد إن',
        description: 'تواصل معي مهنيًا أو اطلع على خبرتي.',
        actionPrefix: 'اذهب إلى',
        actionLabel: 'لينكد إن',
        href: 'https://www.linkedin.com/in/ashraf-khan-code',
        gradientClass: 'bg-gradient-to-b from-sky-700 to-sky-900',
        textClass: 'text-sky-50',
        buttonBgClass: 'bg-sky-200',
      },
      {
        id: 'github',
        title: 'غيت هب',
        description: 'استعرض الشيفرة المصدرية لمشاريعي.',
        actionPrefix: 'اذهب إلى',
        actionLabel: 'غيت هب',
        href: 'https://github.com/ashrafkhanlive',
        gradientClass: 'bg-gradient-to-b from-slate-900 to-slate-950',
        textClass: 'text-slate-50',
        buttonBgClass: 'bg-slate-200',
      },
    ],
  },
};

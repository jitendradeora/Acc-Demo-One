/* Content captured from shjarabclub.ae (9 Dec 2026). Arabic copy is verbatim — edit here; this is the source of truth. */
import type { SiteInfo, NavLink, SocialLink } from './types';

export const SOURCE = "https://shjarabclub.ae" as const;

export const MEDIA = "https://shjarabclub.ae/cms-media/wp-content/uploads/" as const;

export const SITE: SiteInfo = {
  name: "النادي الثقافي العربي",
  logoAlt: "النادي الثقافي العربي - الشارقة",
  metaDescription: "تأسس النادي الثقافي العربي في الشارقة عام 1982، ليكون منارة ثقافية ومجتمعية تجمع أبناء الجاليات العربية في بيئة نابضة بالحياة، ويقدّم باقة متكاملة من البرامج الثقافية والتعليمية والرياضية التي تلبي اهتمامات مختلف الفئات",
  footerAbout: "مؤسسة ثقافية عربية رائدة تهدف إلى تعزيز الهوية الثقافية العربية وفتح آفاق الحوار الإبداعي والفكري، وتعمل تحت مظلة دائرة الثقافة في حكومة الشارقة",
  address: "منطقة المجاز 3، شارع 14، بالقرب من حديقة الصفيا، خلف كورنيش الشارقة.",
  phone: "+971 6 556 0077",
  email: "info@shjarabclub.ae",
  legalEmail: "shjarabclub@gmail.com",
  maps: "https://www.google.ae/maps/place/النادي+الثقافي+العربي+-+الشارقة/@25.3309057,55.3715578,17z/data=!3m1!4b1!4m6!3m5!1s0x3e5f5bbc14070929:0x94e862221fc4cc4c!8m2!3d25.3309009!4d55.3741327!16s%2Fg%2F1trc3fdv?hl=ar",
  copyright: "© 2026 النادي الثقافي العربي. جميع الحقوق محفوظة.",
  popularSearches: [
    "#الشارقة",
    "#أمسية شعرية",
    "#الخط العربي",
    "#فعاليات 2026",
    "#سلطان القاسمي"
  ],
  searchPlaceholder: "ما الذي تبحث عنه؟...",
  social: [
    {
      icon: "youtube",
      label: "يوتيوب",
      url: "https://www.youtube.com/@shjarabclub"
    },
    {
      icon: "instagram",
      label: "إنستغرام",
      url: "https://www.instagram.com/shjarabclub"
    },
    {
      icon: "x",
      label: "إكس",
      url: "https://x.com/shjarabclub"
    },
    {
      icon: "facebook",
      label: "فيسبوك",
      url: "https://www.facebook.com/shjarabclub"
    },
    {
      icon: "linkedin",
      label: "لينكدإن",
      url: "https://www.linkedin.com/company/shjarabclub"
    }
  ]
};

export const NAV: NavLink[] = [
  {
    label: "الرئيسية",
    href: "/",
    livePath: "/"
  },
  {
    label: "عن النادي",
    href: "/about",
    livePath: "/about"
  },
  {
    label: "الأخبار",
    href: "/news",
    livePath: "/news"
  },
  {
    label: "الفعاليات",
    href: "/events",
    livePath: "/events"
  },
  {
    label: "الأرشيف",
    href: "/gallery",
    livePath: "/gallery"
  },
  {
    label: "المقالات",
    href: "/opinions",
    livePath: "/opinions"
  },
  {
    label: "البرامج",
    href: "/programs",
    livePath: "/programs"
  },
  {
    label: "الخدمات",
    href: "/membership",
    livePath: "/membership"
  },
  {
    label: "تواصل معنا",
    href: "/contact",
    livePath: "/contact"
  },
  {
    label: "المنشورات",
    href: "https://publications.shjarabclub.ae/",
    livePath: "https://publications.shjarabclub.ae"
  }
];

export const FOOTER_QUICK: NavLink[] = [
  {
    label: "عن النادي",
    href: "/about"
  },
  {
    label: "الفعاليات",
    href: "/events"
  },
  {
    label: "البرامج",
    href: "/programs"
  },
  {
    label: "تواصل معنا",
    href: "/contact"
  },
  {
    label: "المنشورات",
    href: "https://publications.shjarabclub.ae/"
  }
];

export const FOOTER_JOIN: NavLink[] = [
  {
    label: "تسجيل العضوية",
    href: "/membership/registration"
  },
  {
    label: "فوائد العضوية",
    href: "/membership-benefits"
  },
  {
    label: "شارك آراءك",
    href: "/lecture-hall-booking"
  },
  {
    label: "حجز المرافق",
    href: "/condolence-hall-booking"
  }
];

export const QUOTE = {
  text: "\"الثقافة هي وعاء الحضارة، والشارقة هي حارس هذا الوعاء وأمينه.\"",
  cite: "— مأثورة ثقافية"
} as const;

export const NEWS_AUTHOR = {
  name: "النادي الثقافي العربي - الشارقة",
  bio: "باحث متخصص في الشأن الثقافي العربي ومهتم بتوثيق المشهد الأدبي في الشارقة. يساهم بانتظام في مجلة الكلمة."
} as const;

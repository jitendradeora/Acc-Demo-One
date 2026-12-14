/* Content captured from shjarabclub.ae (9 Dec 2026). Arabic copy is verbatim — edit here; this is the source of truth. */
import type { JoinForm, ContactForm, RegistrationForm, BookingForm } from './types';

export const JOIN: JoinForm = {
  title: "الانضمام إلى الفعالية",
  lead: "يرجى تعبئة النموذج التالي لحجز مقعدك في هذه الفعالية.",
  fields: [
    {
      label: "الاسم الكامل",
      type: "text",
      required: true,
      name: "الاسم_الكامل"
    },
    {
      label: "البريد الإلكتروني",
      type: "email",
      required: true,
      name: "البريد_الإلكتروني"
    },
    {
      label: "رقم الهاتف",
      type: "tel",
      required: true,
      name: "رقم_الهاتف"
    },
    {
      label: "عدد الحضور المرافقين",
      type: "number",
      required: false,
      name: "عدد_الحضور_المرافقين"
    },
    {
      label: "ملاحظات إضافية",
      type: "textarea",
      required: false,
      name: "ملاحظات_إضافية"
    }
  ],
  submit: "تأكيد الانضمام للفعالية",
  back: "العودة إلى تفاصيل الفعالية"
};

export const CONTACT: ContactForm = {
  title: "تواصل معنا",
  lead: "نحن هنا للإجابة على استفساراتكم واقتراحاتكم.",
  fields: [
    {
      label: "الاسم بالكامل",
      type: "text",
      required: true,
      name: "الاسم_بالكامل"
    },
    {
      label: "البريد الإلكتروني",
      type: "email",
      required: true,
      name: "البريد_الإلكتروني"
    },
    {
      label: "الموضوع",
      type: "text",
      required: true,
      name: "الموضوع",
      full: true
    },
    {
      label: "الرسالة",
      type: "textarea",
      required: true,
      name: "الرسالة"
    }
  ],
  submit: "إرسال الرسالة",
  mapsLabel: "افتح في خرائط جوجل"
};

export const REGISTRATION: RegistrationForm = {
  title: "تسجيل العضوية",
  lead: "انضم إلى مجتمع المثقفين والمبدعين العرب واستمتع بجميع المزايا الحصرية",
  sections: [
    {
      title: "بيانات مقدم الطلب",
      fields: [
        {
          label: "الاسم الكامل",
          type: "text",
          required: true,
          name: "الاسم_الكامل"
        },
        {
          label: "الجنسية",
          type: "text",
          required: true,
          name: "الجنسية"
        },
        {
          label: "الجنس",
          type: "select",
          required: true,
          name: "الجنس",
          options: [
            "اختر الجنس...",
            "ذكر",
            "أنثى"
          ]
        },
        {
          label: "تاريخ الميلاد",
          type: "date",
          required: true,
          name: "تاريخ_الميلاد"
        },
        {
          label: "رقم الجواز",
          type: "text",
          required: true,
          name: "رقم_الجواز"
        },
        {
          label: "المهنة",
          type: "text",
          required: false,
          name: "المهنة"
        },
        {
          label: "مكان الإقامة",
          type: "select",
          required: true,
          name: "مكان_الإقامة",
          options: [
            "اختر مكان الإقامة...",
            "أبوظبي",
            "دبي",
            "الشارقة",
            "عجمان",
            "أم القيوين",
            "رأس الخيمة",
            "الفجيرة"
          ]
        }
      ]
    },
    {
      title: "بيانات الاتصال",
      fields: [
        {
          label: "البريد الإلكتروني",
          type: "email",
          required: true,
          name: "البريد_الإلكتروني"
        },
        {
          label: "رقم المتحرك (1)",
          type: "tel",
          required: true,
          name: "رقم_المتحرك_(1)"
        },
        {
          label: "رقم المتحرك (2)",
          type: "tel",
          required: false,
          name: "رقم_المتحرك_(2)"
        }
      ]
    },
    {
      title: "المرفقات المطلوبة",
      fields: [
        {
          label: "صورة جواز السفر",
          type: "file",
          required: true,
          name: "صورة_جواز_السفر",
          hint: "PDF, JPG, PNG, WEBP · الحجم الأقصى 5 MB"
        },
        {
          label: "صورة شخصية حديثة",
          type: "file",
          required: true,
          name: "صورة_شخصية_حديثة",
          hint: "JPG, PNG, WEBP · خلفية بيضاء · الحجم الأقصى 5 MB"
        },
        {
          label: "تحميل بطاقة الهوية الإماراتية",
          type: "file",
          required: true,
          name: "تحميل_بطاقة_الهوية_الإماراتية",
          hint: "JPG, PNG, WEBP · الحجم الأقصى 5 MB"
        }
      ]
    },
    {
      title: "نوع وحالة العضوية",
      fields: [
        {
          label: "نوع العضوية",
          type: "cards",
          required: true,
          name: "نوع_العضوية",
          options: [
            {
              title: "عائلية",
              note: "تشمل الزوج/ة والأبناء"
            },
            {
              title: "فردية",
              note: "للفرد الواحد فقط"
            }
          ]
        }
      ]
    },
    {
      title: "عضوية نادي السباحة",
      fields: [
        {
          label: "الاشتراك في نادي السباحة",
          type: "checkbox",
          required: false,
          name: "الاشتراك_في_نادي_السباحة"
        },
        {
          label: "نوع الطلب",
          type: "cards",
          required: true,
          name: "نوع_الطلب",
          options: [
            {
              title: "جديد",
              note: "عضوية جديدة"
            },
            {
              title: "تجديد",
              note: "تجديد عضوية قائمة"
            }
          ]
        }
      ]
    }
  ],
  agree: "أوافق على الشروط والأحكام الواردة في النموذج",
  declaration: "أقر بأن جميع البيانات المدونة صحيحة، وأتعهد بالالتزام بالنظام الأساسي للنادي الثقافي العربي واللوائح الداخلية.",
  terms: [
    "يجب إتمام البيانات الموضحة أعلاه، مع تقديم صورة عن جواز السفر وصورة شخصية لكل منتسب لإصدار الهوية.",
    "أولياء الأمور مسؤولون عن سلامة أطفالهم أثناء تواجدهم في النادي، ولا تتحمل الإدارة أي مسؤولية ناتجة عن ترك الأطفال دون إشراف مباشر منهم.",
    "يُحظر على الأعضاء التعدي على العاملين أثناء تأدية عملهم، ويحق لهم التقدم بشكوى كتابية إلى الإدارة.",
    "الالتزام بالملابس المحتشمة، ويُمنع دخول مبنى النادي والكافيتيريا بملابس الرياضة أو الشورت.",
    "يحق للنادي إلغاء العضوية في حال إخلال العضو بالأنظمة واللوائح، أو إتلاف الممتلكات، أو القيام بنشاط يتعارض مع مبادئ وأهداف النادي."
  ],
  submit: "تقديم طلب العضوية"
};

export const LECTURE: BookingForm = {
  title: "نموذج حجز قاعة المحاضرات",
  lead: "يرجى تعبئة بيانات الحجز والاطلاع على شروط الحجز قبل إرسال الطلب.",
  noticeTitle: "معلومات الرسوم",
  notice: [
    "قيمة التأمين: 2000 درهم",
    "في حال تجاوز الوقت المحدد، تضاف رسوم قدرها 500 درهم عن كل ساعة إضافية",
    "سيتم تأكيد بقية تفاصيل الحجز والسداد من قبل إدارة النادي بعد مراجعة الطلب"
  ],
  sections: [
    {
      title: "تفاصيل الحجز",
      fields: [
        {
          label: "الغرض من الحجز",
          type: "text",
          required: true,
          name: "الغرض_من_الحجز"
        },
        {
          label: "القاعة المطلوبة",
          type: "radio",
          required: true,
          name: "القاعة_المطلوبة",
          options: [
            "قاعة المناسبات",
            "قاعة المحاضرات",
            "القاعة الدائرية",
            "أخرى"
          ]
        },
        {
          label: "التاريخ المطلوب",
          type: "date",
          required: true,
          name: "التاريخ_المطلوب"
        },
        {
          label: "عدد الأيام",
          type: "number",
          required: true,
          name: "عدد_الأيام"
        },
        {
          label: "فترة الحجز",
          type: "radio",
          required: true,
          name: "فترة_الحجز",
          options: [
            "صباحاً",
            "مساءً"
          ]
        },
        {
          label: "من الساعة",
          type: "time",
          required: true,
          name: "من_الساعة"
        },
        {
          label: "إلى الساعة",
          type: "time",
          required: true,
          name: "إلى_الساعة"
        },
        {
          label: "ملاحظات إضافية",
          type: "textarea",
          required: false,
          name: "ملاحظات_إضافية"
        }
      ]
    },
    {
      title: "بيانات مقدم الطلب",
      fields: [
        {
          label: "اسم مقدم الطلب",
          type: "text",
          required: true,
          name: "اسم_مقدم_الطلب"
        },
        {
          label: "رقم بطاقة الهوية",
          type: "text",
          required: true,
          name: "رقم_بطاقة_الهوية"
        },
        {
          label: "الهاتف المتحرك",
          type: "tel",
          required: true,
          name: "الهاتف_المتحرك"
        },
        {
          label: "البريد الإلكتروني",
          type: "email",
          required: true,
          name: "البريد_الإلكتروني"
        },
        {
          label: "صورة عن بطاقة الهوية",
          type: "file",
          required: true,
          name: "صورة_عن_بطاقة_الهوية",
          hint: "PDF أو JPG أو PNG، بحجم لا يتجاوز 2 ميجابايت"
        }
      ]
    }
  ],
  termsTitle: "الشروط والإقرار",
  terms: "يلتزم مقدم الطلب باستخدام القاعة المحجوزة فقط، وعدم استخدام الساحات أو الممرات التابعة للنادي، واستخدام القاعة للغرض المحجوز من أجله فقط، ويتحمل مسؤولية أي تلفيات وفقاً لأنظمة النادي.",
  sign: "الاسم كما سيظهر في الإقرار",
  agree: "أوافق على شروط الحجز والاستخدام",
  submit: "إرسال طلب الحجز",
  asideTitle: "لماذا مشاركة آرائك مهمة؟",
  aside: [
    "تساعدنا في تحسين خدماتنا وبرامجنا الثقافية",
    "نطور فعاليات وأنشطة تلبي احتياجاتكم واهتماماتكم"
  ]
};

export const CONDOLENCE: BookingForm = {
  title: "نموذج حجز قاعة عزاء",
  lead: "يرجى تعبئة بيانات الحجز وبيانات مستأجر القاعة وبيانات المتوفي قبل إرسال الطلب.",
  noticeTitle: "الفترات المتاحة للحجز:",
  notice: [
    "صباحاً: من 10:00 صباحاً إلى 2:00 مساءً",
    "مساءً: من 6:00 مساءً إلى 10:00 مساءً",
    "في حال وجود طلب استثنائي، يرجى توضيحه وسيتم مراجعته من قبل إدارة النادي."
  ],
  sections: [
    {
      title: "تفاصيل الحجز",
      fields: [
        {
          label: "تاريخ بداية الحجز",
          type: "date",
          required: true,
          name: "تاريخ_بداية_الحجز"
        },
        {
          label: "عدد الأيام",
          type: "number",
          required: true,
          name: "عدد_الأيام"
        },
        {
          label: "الفترة",
          type: "radio",
          required: true,
          name: "الفترة",
          options: [
            "صباحاً (10:00 صباحاً - 2:00 مساءً)",
            "مساءً (6:00 مساءً - 10:00 مساءً)"
          ]
        },
        {
          label: "هل لديكم طلب استثنائي للوقت؟",
          type: "radio",
          required: false,
          name: "هل_لديكم_طلب_استثنائي_للوقت؟",
          options: [
            "نعم",
            "لا"
          ]
        }
      ]
    },
    {
      title: "بيانات مقدم الطلب",
      fields: [
        {
          label: "الاسم الكامل",
          type: "text",
          required: true,
          name: "الاسم_الكامل"
        },
        {
          label: "رقم الهاتف",
          type: "tel",
          required: false,
          name: "رقم_الهاتف"
        },
        {
          label: "رقم الهاتف المتحرك",
          type: "tel",
          required: true,
          name: "رقم_الهاتف_المتحرك"
        },
        {
          label: "البريد الإلكتروني",
          type: "email",
          required: true,
          name: "البريد_الإلكتروني"
        },
        {
          label: "رقم بطاقة الهوية",
          type: "text",
          required: true,
          name: "رقم_بطاقة_الهوية"
        },
        {
          label: "الوظيفة",
          type: "text",
          required: false,
          name: "الوظيفة"
        },
        {
          label: "جهة العمل",
          type: "text",
          required: false,
          name: "جهة_العمل"
        },
        {
          label: "صورة عن بطاقة الهوية",
          type: "file",
          required: true,
          name: "صورة_عن_بطاقة_الهوية",
          hint: "PDF أو JPG أو PNG، بحجم لا يتجاوز 2 ميجابايت"
        }
      ]
    },
    {
      title: "بيانات المتوفي",
      fields: [
        {
          label: "اسم المتوفي",
          type: "text",
          required: true,
          name: "اسم_المتوفي"
        },
        {
          label: "الجنسية",
          type: "text",
          required: false,
          name: "الجنسية"
        },
        {
          label: "داخل / خارج الدولة",
          type: "radio",
          required: true,
          name: "داخل_/_خارج_الدولة",
          options: [
            "داخل الدولة",
            "خارج الدولة"
          ]
        },
        {
          label: "صلة القرابة بمقدم الطلب",
          type: "select",
          required: true,
          name: "صلة_القرابة_بمقدم_الطلب",
          options: [
            "اختر...",
            "الأب",
            "الأم",
            "الزوج",
            "الزوجة",
            "الابن",
            "الابنة",
            "الأخ",
            "الأخت",
            "قريب",
            "أخرى"
          ]
        }
      ]
    }
  ],
  termsTitle: "الشروط والإقرار",
  terms: "يلتزم مقدم الطلب باستخدام القاعة المخصصة فقط، وعدم استخدام الساحات أو المرافق غير المخصصة، وعدم استخدام مواقد الغاز أو الأجهزة الكهربائية الخاصة بالطهي، والالتزام بأنظمة النادي والآداب العامة، ويتحمل مسؤولية أي تلفيات.",
  sign: "الاسم كما سيظهر في الإقرار",
  agree: "أوافق على شروط استخدام القاعة",
  submit: "إرسال طلب الحجز"
};

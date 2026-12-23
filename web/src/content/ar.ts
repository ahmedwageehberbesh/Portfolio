import type { PortfolioCopy } from './types';

export const ar = {
  meta: {
    title: 'أحمد وجيه — مهندس برمجيات',
    description:
      'معرض أعمال مهندس برمجيات يعرض تطوير Flutter، هندسة الخلفية، مشاريع واقعية، ومسار تعلم في بيئة .NET.',
  },
  nav: [
    { id: 'hero', label: 'الرئيسية' },
    { id: 'about', label: 'نبذة' },
    { id: 'skills', label: 'المهارات' },
    { id: 'learning', label: 'التعلم' },
    { id: 'projects', label: 'المشاريع' },
    { id: 'education', label: 'التعليم' },
    { id: 'contact', label: 'تواصل' },
  ],
  hero: {
    headline: 'أبني حلولاً برمجية بالكود والإبداع وهندسة الأنظمة.',
    description:
      'مهندس برمجيات شغوف ببناء تطبيقات عملية، وتصميم أنظمة خلفية موثوقة، وصناعة تجارب رقمية ذات معنى.',
    viewProjects: 'عرض مشاريعي',
    downloadCv: 'تحميل السيرة الذاتية',
  },
  about: {
    title: 'نبذة عني',
    paragraphs: [
      'أتعامل مع هندسة البرمجيات كحرفة لتحويل المشكلات الحقيقية إلى أنظمة واضحة قابلة للصيانة. عملي يمتد بين تطبيقات جوال بـ Flutter وخدمات خلفية تقدم واجهات API مدروسة، وتخزن البيانات بمسؤولية، وتحترم قواعد الأعمال والمصادقة.',
      'في مشاريعي الأخيرة ساهمت في تدفقات الرحلات والحجوزات، وإدارة العملاء والمستأجرين، والبنى التي تدعمها في قواعد البيانات. يهمّني ترابط الطبقات—من حالة الواجهة وعقود الـ API إلى تصميم المخطط والنشر.',
      'أحل المشكلات بتقسيمها إلى أجزاء قابلة للاختبار، وقراءة الكود القائم قبل إضافة تجريدات جديدة، والتكرار بناءً على الملاحظات. التعلم المستمر جزء من ذلك: أعمّق أساسيات التصميم البرمجي بينما أتوسع في منظومة Microsoft .NET كمسار تعلم مستقل عن التقنيات التي أستخدمها في العمل اليومي.',
    ],
  },
  skills: {
    title: 'المهارات التقنية',
    subtitle:
      'مهارات مُجمّعة حسب المجال. التسميات تميّز ما أعمل به حالياً عما طبّقته في مشاريع—دون نسب إتقان.',
    familiarity: {
      active: 'عمل نشط',
      practical: 'خبرة تطبيقية',
    },
    categories: {
      mobile: 'تطوير الجوال',
      backend: 'تطوير الخلفية',
      databases: 'قواعد البيانات',
      engineering: 'هندسة البرمجيات',
    },
  },
  learning: {
    title: 'أستكشف حالياً منظومة .NET',
    description:
      'التعلم المستمر جزء أساسي من مسيرتي كمهندس برمجيات. أقوّي الآن مهاراتي في تطوير الخلفية وأوسّع معرفتي بمنظومة Microsoft .NET.',
    statusLegend: {
      exploring: 'استكشاف',
      learning: 'تعلم',
      completed: 'مكتمل',
    },
    phases: {
      'phase-01': {
        title: 'المرحلة 01 — أساسيات C#',
        topics: {
          'csharp-syntax': 'صياغة C#',
          'data-types': 'أنواع البيانات والتحكم في التدفق',
          'methods-classes': 'الدوال والفئات',
          oop: 'البرمجة كائنية التوجه',
          'oop-pillars': 'التغليف والوراثة وتعدد الأشكال والتجريد',
          'interfaces-generics': 'الواجهات والأنواع العامة',
        },
      },
      'phase-02': {
        title: 'المرحلة 02 — C# متقدم وتصميم البرمجيات',
        topics: {
          'collections-linq': 'المجموعات وLINQ',
          'exception-handling': 'معالجة الاستثناءات',
          'delegates-events': 'المفوّضون والأحداث',
          async: 'البرمجة غير المتزامنة',
          solid: 'مبادئ SOLID',
          'design-patterns': 'أنماط التصميم',
        },
      },
      'phase-03': {
        title: 'المرحلة 03 — ASP.NET Core',
        topics: {
          'aspnet-fundamentals': 'أساسيات ASP.NET Core',
          'dependency-injection': 'حقن التبعيات',
          middleware: 'الوسيط (Middleware)',
          'web-apis': 'واجهات Web RESTful',
          auth: 'المصادقة والتفويض',
        },
      },
      'phase-04': {
        title: 'المرحلة 04 — الوصول إلى البيانات',
        topics: {
          'ef-core': 'Entity Framework Core',
          'linq-data': 'LINQ',
          'sql-server': 'SQL Server',
          relationships: 'علاقات قواعد البيانات',
          migrations: 'الهجرات (Migrations)',
        },
      },
      'phase-05': {
        title: 'المرحلة 05 — البنية والممارسات المهنية',
        topics: {
          'clean-architecture': 'البنية النظيفة (Clean Architecture)',
          repository: 'نمط المستودع',
          'unit-testing': 'اختبار الوحدات',
          security: 'أمان التطبيقات',
          performance: 'الأداء وقابلية التوسع',
        },
      },
    },
  },
  projects: {
    title: 'مشاريع مميزة',
    subtitle:
      'أنظمة واقعية ساهمت في بنائها. التفاصيل تعكس مساهمتي؛ الروابط والوسائط تظهر عند توفرها علناً.',
    roleLabel: 'الدور',
    contributionsLabel: 'أبرز المساهمات',
    technologiesLabel: 'التقنيات',
    githubLabel: 'GitHub',
    liveDemoLabel: 'عرض مباشر',
    screenshotPlaceholder: 'لقطة الشاشة قريباً',
    exploreCaseStudy: 'استكشف دراسة الحالة الهندسية',
    conceptualVisualLabel: 'خريطة نظام مفاهيمية',
    highlightStatus: {
      implemented: 'مُنفَّذ',
      'in-progress': 'قيد التنفيذ',
      planned: 'مخطط',
    },
    items: {
      'afifi-travel': {
        title: 'العفيفي ترافيل',
        category: 'نظام إدارة النقل والحجوزات',
        description:
          'منصة نقل إنتاجية تربط حجز العملاء وتنفيذ السائقين وإدارة الرحلات في الخلفية.',
        role: 'هندسة برمجيات — جوال، خلفية، تصميم API، قواعد بيانات، وتكامل الدفع',
        contributions: [
          'تصميم وبناء تطبيقات Flutter للعملاء والسائقين والعمليات',
          'خلفية FastAPI بطبقات use cases وrepositories ونموذج MySQL',
          'الحجز، hold للمقاعد، مصادقة JWT حسب الأدوار، وتدفقات Paymob',
        ],
        highlights: [
          { text: 'تطبيقات جوال بـ Flutter' },
          { text: 'تطوير واجهات API للخلفية' },
          { text: 'إدارة الرحلات والحجوزات' },
          { text: 'المصادقة والتفويض' },
          { text: 'تكامل الدفع' },
          { text: 'تصميم قاعدة البيانات ومنطق الأعمال' },
        ],
      },
      nasq: {
        title: 'نسق',
        category: 'منصة حجز SaaS متعددة المستأجرين',
        description:
          'منصة حجز قابلة للتوسع تخدم عدة أعمال حجز عبر بنية برمجية مشتركة متعددة المستأجرين.',
        role: '',
        contributions: [],
        highlights: [
          { text: 'بنية متعددة المستأجرين' },
          { text: 'إدارة المستأجرين والفروع' },
          { text: 'سير عمل الحجوزات' },
          { text: 'المصادقة وإدارة المستخدمين' },
          { text: 'بنية قاعدة البيانات' },
          { text: 'تصميم خلفية موجّه لـ SaaS' },
        ],
      },
    },
  },
  education: {
    title: 'التعليم والشهادات',
    subtitle: 'المسار الأكاديمي وبرامج التطوير المهني.',
    items: {
      'comm-electronics': {
        title: 'هندسة الاتصالات والإلكترونيات',
        institution: 'GEI Alumni — الجيزة، مصر',
        detail: 'بكالوريوس قيد الإتمام (أكتوبر 2023 – حتى الآن).',
      },
      'alx-aice': {
        title: 'AICE — أساسيات المسار المهني في الذكاء الاصطناعي',
        institution: 'ALX Africa',
        detail: 'أساسيات الذكاء الاصطناعي واستخدامه العملي واتخاذ القرار المعتمد على البيانات.',
      },
      'iti-cs50': {
        title: 'CS50T',
        institution: 'معهد تكنولوجيا المعلومات (ITI)',
        detail: 'مبادئ علوم الحاسب والبرمجة.',
      },
    },
  },
  contact: {
    title: 'تواصل',
    headline: 'لديك مشروع أو فرصة؟',
    description:
      'أرحّب بالتواصل مع المطورين، واستكشاف الفرص، والعمل على مشاريع برمجية ذات قيمة.',
    emailLabel: 'البريد الإلكتروني',
    form: {
      name: 'الاسم',
      email: 'بريدك الإلكتروني',
      message: 'الرسالة',
      send: 'إرسال الرسالة',
      sending: 'جاري الإرسال…',
      success: 'شكراً — وصلت رسالتك وسأرد عليك قريباً.',
      successMailto:
        'سيُفتح تطبيق البريد والرسالة جاهزة — اضغط إرسال من هناك لتوصلني.',
      error: 'حدث خطأ. حاول مرة أخرى أو تواصل عبر البريد مباشرة.',
      setupHint:
        'لاستقبال الرسائل هنا، أضف web3formsAccessKey أو email في src/content/profile.ts.',
    },
  },
  footer: {
    tagline: 'مهندس برمجيات — أبني أنظمة عملية بعناية.',
  },
  language: {
    en: 'English',
    ar: 'العربية',
    switchTo: 'تغيير اللغة',
  },
  theme: {
    switchToLight: 'التبديل إلى الوضع النهاري',
    switchToDark: 'التبديل إلى الوضع الليلي',
  },
  caseStudy: {
    backToProjects: 'العودة إلى المشاريع',
    tableOfContents: 'في هذه الصفحة',
    onThisPage: 'الأقسام',
    capabilityStatus: {
      implemented: 'منشور',
      'in-progress': 'قيد التطوير',
      planned: 'مخطط',
    },
    workflowLabels: {
      trigger: 'المُحفّز',
      steps: 'الخطوات الرئيسية',
      validation: 'التحقق',
      components: 'مكوّنات النظام',
      outcome: 'النتيجة',
      failures: 'معالجة الفشل',
    },
    solutionLabels: {
      purpose: 'الغرض',
      value: 'القيمة التجارية',
      components: 'المكوّنات الرئيسية',
    },
    decisionLabels: {
      problem: 'المشكلة',
      rationale: 'لماذا يصلح',
      alternatives: 'بدائل',
      tradeoffs: 'مفاضلات',
      role: 'الدور في البنية',
    },
    architectureRequestFlow: 'مسار الطلب',
  },
} satisfies PortfolioCopy;
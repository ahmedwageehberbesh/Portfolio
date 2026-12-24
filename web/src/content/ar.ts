import type { PortfolioCopy } from './types';

export const ar = {
  meta: {
    title: 'أحمد وجيه، مهندس برمجيات',
    description:
      'معرض أعمال مهندس برمجيات يعرض تطوير Flutter، هندسة الخلفية، مشاريع واقعية، ومسار تعلم في بيئة .NET.',
  },
  nav: [
    { id: 'projects', label: 'المشاريع' },
    { id: 'skills', label: 'المهارات' },
    { id: 'about', label: 'نبذة' },
    { id: 'education', label: 'التعليم' },
    { id: 'contact', label: 'تواصل' },
  ],
  navLabels: {
    primary: 'الرئيسية',
    openMenu: 'فتح القائمة',
    closeMenu: 'إغلاق القائمة',
  },
  hero: {
    headline: 'أنا أحمد وجيه. أبني تطبيقات الجوال والأنظمة التي تعمل خلفها.',
    description:
      'Flutter على الهاتف، وFastAPI وSQL على الخادم. مشروعي الأساسي منصة حجز لشركة نقل بين المدن، ويمكنك هنا تجربة أهم مشكلة فيها: شخصان يريدان المقعد نفسه.',
    viewProjects: 'عرض مشاريعي',
    downloadCv: 'تحميل السيرة الذاتية',
    contact: 'تواصل معي',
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
    title: 'المهارات، وأين استخدمتها',
    subtitle:
      'اختر مهارة لترى المشروع الذي استُخدمت فيه ودورها هناك.',
    familiarity: {
      active: 'عمل نشط',
      practical: 'خبرة تطبيقية',
    },
    noEvidence: 'غير مرتبطة بعد بمشروع معروض هنا.',
    notInProject: 'لم تُستخدم في هذا المشروع.',
    readCaseStudy: 'اقرأ دراسة الحالة',
    categories: {
      mobile: 'تطوير الجوال',
      backend: 'تطوير الخلفية',
      databases: 'قواعد البيانات',
      engineering: 'هندسة البرمجيات',
    },
  },
  learning: {
    title: 'أتعلم الآن: ‎.NET',
    description:
      'أقوّي مهاراتي في تطوير الخلفية من خلال منظومة Microsoft .NET. هذا مسار تعلم مستقل عن التقنيات التي أستخدمها في مشاريعي اليوم.',
    statusLegend: {
      exploring: 'لاحقاً',
      learning: 'أتعلمه الآن',
      completed: 'مكتمل',
    },
    completedCount: 'اكتمل {done} من {total}',
    phases: {
      'phase-01': {
        title: 'أساسيات C#‎',
        topics: {
          'csharp-syntax': 'صياغة C#‎',
          'data-types': 'أنواع البيانات والتحكم في التدفق',
          'methods-classes': 'الدوال والفئات',
          oop: 'البرمجة كائنية التوجه',
          'oop-pillars': 'التغليف والوراثة وتعدد الأشكال والتجريد',
          'interfaces-generics': 'الواجهات والأنواع العامة',
        },
      },
      'phase-02': {
        title: 'C#‎ متقدم وتصميم البرمجيات',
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
        title: 'ASP.NET Core',
        topics: {
          'aspnet-fundamentals': 'أساسيات ASP.NET Core',
          'dependency-injection': 'حقن التبعيات',
          middleware: 'الوسيط (Middleware)',
          'web-apis': 'واجهات Web RESTful',
          auth: 'المصادقة والتفويض',
        },
      },
      'phase-04': {
        title: 'الوصول إلى البيانات',
        topics: {
          'ef-core': 'Entity Framework Core',
          'linq-data': 'LINQ',
          'sql-server': 'SQL Server',
          relationships: 'علاقات قواعد البيانات',
          migrations: 'الهجرات (Migrations)',
        },
      },
      'phase-05': {
        title: 'البنية والممارسات المهنية',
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
    title: 'المشاريع',
    subtitle:
      'نظاما حجز: أحدهما لشركة نقل واحدة، والآخر تتشاركه عدة أعمال.',
    roleLabel: 'الدور',
    contributionsLabel: 'أبرز المساهمات',
    technologiesLabel: 'التقنيات',
    githubLabel: 'GitHub',
    liveDemoLabel: 'عرض مباشر',
    exploreCaseStudy: 'اقرأ دراسة الحالة',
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
    items: {
      'comm-electronics': {
        title: 'هندسة الاتصالات والإلكترونيات',
        institution: 'معهد الجيزة الهندسي، الجيزة، مصر',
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
    copyEmail: 'نسخ البريد الإلكتروني',
    copied: 'تم النسخ',
    location: 'القليوبية، مصر',
    form: {
      name: 'الاسم',
      email: 'بريدك الإلكتروني',
      message: 'الرسالة',
      send: 'إرسال الرسالة',
      sending: 'جاري الإرسال…',
      success: 'تم إرسال الرسالة. سأرد على البريد الذي كتبته.',
      successMailto:
        'يُفترض أن تطبيق البريد فُتح الآن والرسالة جاهزة. إن لم يُفتح شيء، انسخ بريدي الإلكتروني.',
      error: 'لم تُرسل الرسالة. ما كتبته ما زال هنا: حاول مرة أخرى أو راسلني بالبريد مباشرة.',
      openEmailApp: 'فتح في تطبيق البريد',
      mailtoNote: 'سيُفتح تطبيق البريد لديك والرسالة مكتوبة، ثم ترسلها من هناك.',
      errors: {
        name: 'اكتب اسمك.',
        email: 'اكتب بريداً إلكترونياً مثل name@example.com.',
        message: 'اكتب رسالة.',
      },
    },
  },
  footer: {
    name: 'أحمد وجيه',
    tagline: 'الكود المصدري لهذا الموقع على',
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
    explorer: {
      hint: 'اختر أي جزء لترى دوره وما يتصل به.',
      connects: 'يتصل بـ',
      nodes: {
        customer: 'تطبيق العملاء',
        driver: 'تطبيق السائقين',
        admin: 'تطبيق الإدارة',
        api: 'FastAPI',
        usecases: 'حالات الاستخدام والخدمات',
        repositories: 'المستودعات',
        mysql: 'MySQL',
        redis: 'Redis',
        paymob: 'Paymob',
        fcm: 'إشعارات FCM',
      },
      redis: 'يسرّع قراءات الرحلات المتكررة ويحفظ رموز OTP قصيرة العمر. لا تُخزَّن الحجوزات هنا أبداً.',
      paymob: 'يستقبل مدفوعات البطاقات والمحافظ، ثم يؤكدها لاحقاً عبر webhook موقّع إلى الـ API.',
      fcm: 'يوصل الإشعارات إلى تطبيقات الجوال.',
    },
  },
  booking: {
    label: 'تجربة حجز مقعد',
    route: 'القاهرة إلى الإسكندرية',
    note: 'محاكاة ببيانات تجريبية، مبنية على القواعد التي نفذتها في العفيفي ترافيل.',
    front: 'المقدمة',
    seat: 'مقعد {n}',
    seatStates: { free: 'متاح', taken: 'محجوز', selected: 'محدد', held: 'محجوز لك مؤقتاً', confirmed: 'حجزك المؤكد' },
    legend: { free: 'متاح', yours: 'مقعدك', taken: 'محجوز' },
    titles: {
      browsing: 'اختر مقعداً',
      selected: 'اخترت المقعد {n}',
      held: 'المقعد {n} محجوز لك مؤقتاً',
      confirmed: 'تم حجز المقعد {n}',
      conflict: 'المقعد {n} حُجز قبلك بلحظة',
      expired: 'انتهى حجزك المؤقت للمقعد {n}',
    },
    actions: {
      hold: 'احجز المقعد مؤقتاً',
      confirm: 'تأكيد الحجز',
      release: 'ترك المقعد',
      rival: 'دع شخصاً آخر يسبقك إليه',
      rivalHeld: 'دع شخصاً آخر يحاول حجزه',
      again: 'احجز مقعداً آخر',
    },
    timeLeft: 'الوقت المتبقي',
    server: 'على الخادم',
    explain: {
      browsing: 'خريطة المقاعد مجرد صورة. الخادم هو من يقرر لمن المقعد.',
      selected: 'لم يُحجز شيء بعد. ما زال بإمكان عميل آخر أن يسبقك إلى هذا المقعد.',
      rivalWaiting: 'أخذه عميل آخر الآن، وخريطتك لا تعرف ذلك بعد. جرّب حجز المقعد.',
      held: 'يُقفل صف المقعد أثناء تسجيل الحجز المؤقت، فيفوز به عميل واحد فقط. مدة الحجز هنا قصيرة لترى انتهاءها.',
      protected: 'حاول عميل آخر وتلقى 409 Conflict. حجزك المؤقت يحمي المقعد.',
      confirmed: 'يُحفظ الحجز في معاملة واحدة، ويمنع مفتاح idempotency تكرار الحجز عند الضغط مرتين.',
      conflict: 'ردّ الخادم بـ 409 Conflict وتحدّثت خريطتك. اختر مقعداً آخر.',
      expired: 'المقاعد غير المدفوعة تعود للبيع تلقائياً. اختر مقعداً للمحاولة من جديد.',
    },
    ticket: 'تذكرة تجريبية',
  },
} satisfies PortfolioCopy;
import type { ProjectId } from './projects';
import type { Locale, SkillFamiliarity } from './types';

export interface SkillEntry {
  name: string;
  familiarity: SkillFamiliarity;
  /** What the skill did in each project. Only add what the project content supports. */
  evidence?: Partial<Record<ProjectId, Record<Locale, string>>>;
}

export interface SkillCategory {
  id: string;
  skills: SkillEntry[];
}

const AFIFI = 'afifi-travel';

export const skillCategories: SkillCategory[] = [
  {
    id: 'mobile',
    skills: [
      {
        name: 'Flutter',
        familiarity: 'active',
        evidence: {
          [AFIFI]: {
            en: 'Three apps: one for customers, one for drivers, one for operations staff.',
            ar: 'ثلاثة تطبيقات: للعملاء وللسائقين ولفريق العمليات.',
          },
          nasq: {
            en: 'Two apps: one for company admins and one for drivers.',
            ar: 'تطبيقان: لإدارة الشركة وللسائقين.',
          },
        },
      },
      {
        name: 'Dart',
        familiarity: 'active',
        evidence: {
          [AFIFI]: {
            en: 'App logic, models and networking in all three mobile apps.',
            ar: 'منطق التطبيق والنماذج والاتصال بالشبكة في التطبيقات الثلاثة.',
          },
          nasq: {
            en: 'App logic, models and networking in both apps.',
            ar: 'منطق التطبيق والنماذج والاتصال بالشبكة في التطبيقين.',
          },
        },
      },
      {
        name: 'Firebase',
        familiarity: 'practical',
        evidence: {
          [AFIFI]: {
            en: 'Push notifications to the mobile apps through Firebase Cloud Messaging.',
            ar: 'إشعارات لتطبيقات الجوال عبر Firebase Cloud Messaging.',
          },
        },
      },
      {
        name: 'State Management',
        familiarity: 'practical',
        evidence: {
          [AFIFI]: {
            en: 'Cubit, with explicit loading, error and empty states.',
            ar: 'Cubit مع حالات واضحة للتحميل والخطأ والفراغ.',
          },
          nasq: {
            en: 'Cubit in both apps.',
            ar: 'Cubit في التطبيقين.',
          },
        },
      },
      {
        name: 'REST API Integration',
        familiarity: 'practical',
        evidence: {
          [AFIFI]: {
            en: 'Dio interceptors that refresh sessions and handle lost connections.',
            ar: 'معترضات Dio لتجديد الجلسات والتعامل مع انقطاع الاتصال.',
          },
          nasq: {
            en: 'Dio, with session handling and a live passenger list for drivers.',
            ar: 'Dio مع إدارة الجلسات وقائمة ركاب مباشرة للسائقين.',
          },
        },
      },
    ],
  },
  {
    id: 'backend',
    skills: [
      {
        name: 'Python',
        familiarity: 'active',
        evidence: {
          [AFIFI]: {
            en: 'The whole backend, including the worker that reconciles open payments.',
            ar: 'الخلفية كاملة، ومنها العامل الذي يسوّي المدفوعات المفتوحة.',
          },
          nasq: {
            en: 'Business rules and use cases for the whole platform.',
            ar: 'قواعد العمل وحالات الاستخدام للمنصة كلها.',
          },
        },
      },
      {
        name: 'FastAPI',
        familiarity: 'active',
        evidence: {
          [AFIFI]: {
            en: 'Thin endpoints over use cases, serving three apps from one backend.',
            ar: 'نقاط وصول خفيفة فوق حالات الاستخدام، تخدم ثلاثة تطبيقات من خلفية واحدة.',
          },
          nasq: {
            en: 'One async API shared by many transport companies.',
            ar: 'واجهة API واحدة غير متزامنة تتشاركها عدة شركات نقل.',
          },
        },
      },
      {
        name: 'RESTful APIs',
        familiarity: 'practical',
        evidence: {
          [AFIFI]: {
            en: 'Versioned APIs: v1 for staff and drivers, v2 for customers.',
            ar: 'واجهات بإصدارات: v1 للموظفين والسائقين وv2 للعملاء.',
          },
          nasq: {
            en: 'APIs for company staff, drivers and the platform team.',
            ar: 'واجهات لموظفي الشركات والسائقين وفريق المنصة.',
          },
        },
      },
      {
        name: 'Authentication and Authorization',
        familiarity: 'practical',
        evidence: {
          [AFIFI]: {
            en: 'JWT sessions with refresh, OTP sign-up and access rules per role.',
            ar: 'جلسات JWT مع التجديد، وتسجيل عبر OTP، وصلاحيات لكل دور.',
          },
          nasq: {
            en: 'Custom roles per company, with a permission check on each route.',
            ar: 'أدوار مخصصة لكل شركة مع فحص الصلاحية في كل مسار.',
          },
        },
      },
      {
        name: 'Backend Architecture',
        familiarity: 'practical',
        evidence: {
          [AFIFI]: {
            en: 'Endpoints, use cases and repositories kept in separate layers.',
            ar: 'فصل نقاط الوصول وحالات الاستخدام والمستودعات في طبقات.',
          },
          nasq: {
            en: 'Multi-tenant Clean Architecture, split by feature.',
            ar: 'بنية نظيفة متعددة المستأجرين مقسمة حسب الميزات.',
          },
        },
      },
    ],
  },
  {
    id: 'databases',
    skills: [
      {
        name: 'MySQL',
        familiarity: 'active',
        evidence: {
          [AFIFI]: {
            en: 'The record of every trip, seat, booking and payment.',
            ar: 'سجل كل رحلة ومقعد وحجز ودفعة.',
          },
        },
      },
      {
        name: 'PostgreSQL',
        familiarity: 'active',
        evidence: {
          nasq: {
            en: 'A separate schema for each company.',
            ar: 'مخطط منفصل لكل شركة.',
          },
        },
      },
      {
        name: 'Database Design',
        familiarity: 'practical',
        evidence: {
          [AFIFI]: {
            en: 'A trip owns its seats; bookings link trips, customers and payments.',
            ar: 'الرحلة تملك مقاعدها، والحجوزات تربط الرحلات والعملاء والمدفوعات.',
          },
          nasq: {
            en: 'Shared platform data kept apart from each company’s own data.',
            ar: 'فصل بيانات المنصة المشتركة عن بيانات كل شركة.',
          },
        },
      },
      {
        name: 'SQL',
        familiarity: 'practical',
        evidence: {
          [AFIFI]: {
            en: 'Row locks with SELECT … FOR UPDATE, to prevent double booking.',
            ar: 'قفل الصفوف عبر SELECT … FOR UPDATE لمنع الحجز المزدوج.',
          },
          nasq: {
            en: 'Seat locks with FOR UPDATE and SKIP LOCKED.',
            ar: 'قفل المقاعد عبر FOR UPDATE وSKIP LOCKED.',
          },
        },
      },
    ],
  },
  {
    id: 'engineering',
    skills: [
      { name: 'Object-Oriented Programming', familiarity: 'practical' },
      {
        name: 'MVVM',
        familiarity: 'practical',
        evidence: {
          [AFIFI]: { en: 'The structure of the admin app.', ar: 'بنية تطبيق الإدارة.' },
        },
      },
      {
        name: 'Repository Pattern',
        familiarity: 'practical',
        evidence: {
          [AFIFI]: {
            en: 'Used in the Flutter apps and the backend, so screens never deal with HTTP or SQL.',
            ar: 'في تطبيقات Flutter والخلفية، فلا تتعامل الشاشات مع HTTP أو SQL.',
          },
          nasq: {
            en: 'Keeps database queries out of the booking rules.',
            ar: 'يبقي استعلامات قاعدة البيانات خارج قواعد الحجز.',
          },
        },
      },
      {
        name: 'API Design',
        familiarity: 'practical',
        evidence: {
          [AFIFI]: {
            en: 'Consistent errors and validated requests across three clients.',
            ar: 'أخطاء موحّدة وطلبات مُتحقق منها عبر ثلاثة تطبيقات.',
          },
          nasq: {
            en: 'Conflicts return the existing booking and what to do next.',
            ar: 'عند التعارض يعود الحجز القائم مع الخطوة التالية.',
          },
        },
      },
      {
        name: 'Git and GitHub',
        familiarity: 'practical',
        evidence: {
          [AFIFI]: { en: 'Version control and collaboration.', ar: 'إدارة الإصدارات والتعاون.' },
          nasq: {
            en: 'Version control for the backend and both apps.',
            ar: 'إدارة إصدارات الخلفية والتطبيقين.',
          },
        },
      },
      {
        name: 'Docker',
        familiarity: 'active',
        evidence: {
          [AFIFI]: {
            en: 'The API and Redis run together with Docker Compose.',
            ar: 'تشغيل الـ API وRedis معاً عبر Docker Compose.',
          },
          nasq: {
            en: 'The API, PostgreSQL and Redis run together with Docker Compose.',
            ar: 'تشغيل الـ API وPostgreSQL وRedis معاً عبر Docker Compose.',
          },
        },
      },
    ],
  },
];

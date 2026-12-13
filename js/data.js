/**
 * data.js
 * Single source of truth for portfolio content.
 * Keeping data separate from rendering logic (ui.js) makes the site
 * easy to update without touching markup or DOM code.
 */

export const skillGroups = [
  {
    id: 'frontend',
    label: 'Frontend',
    icon: 'fa-solid fa-display',
    accent: 'red',
    skills: [
      { name: 'Angular', icon: 'fa-brands fa-angular' },
      { name: 'TypeScript', icon: 'fa-solid fa-file-code' },
      { name: 'JavaScript (ES6+)', icon: 'fa-brands fa-js' },
      { name: 'RxJS & Signals', icon: 'fa-solid fa-bolt' },
      { name: 'HTML5', icon: 'fa-brands fa-html5' },
      { name: 'CSS3', icon: 'fa-brands fa-css3-alt' },
      { name: 'Tailwind CSS', icon: 'fa-solid fa-wind' },
      { name: 'Bootstrap', icon: 'fa-brands fa-bootstrap' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    icon: 'fa-solid fa-server',
    accent: 'emerald',
    skills: [
      { name: 'NestJS', icon: 'fa-solid fa-cubes' },
      { name: 'Node.js', icon: 'fa-brands fa-node-js' },
      { name: 'Express', icon: 'fa-solid fa-route' },
      { name: 'REST APIs', icon: 'fa-solid fa-plug' },
      { name: 'JWT Authentication', icon: 'fa-solid fa-key' },
      { name: 'Authorization (RBAC)', icon: 'fa-solid fa-user-shield' },
    ],
  },
  {
    id: 'database',
    label: 'Database',
    icon: 'fa-solid fa-database',
    accent: 'blue',
    skills: [
      { name: 'PostgreSQL', icon: 'fa-solid fa-database' },
      { name: 'SQL', icon: 'fa-solid fa-table' },
      { name: 'TypeORM', icon: 'fa-solid fa-diagram-project' },
      { name: 'Firebase (Firestore)', icon: 'fa-solid fa-fire' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Workflow',
    icon: 'fa-solid fa-screwdriver-wrench',
    accent: 'amber',
    skills: [
      { name: 'Git', icon: 'fa-brands fa-git-alt' },
      { name: 'GitHub', icon: 'fa-brands fa-github' },
      { name: 'VS Code', icon: 'fa-solid fa-code' },
      { name: 'Postman', icon: 'fa-solid fa-paper-plane' },
      { name: 'Docker', icon: 'fa-brands fa-docker' },
    ],
  },
];

export const projects = [
  {
    id: 'mocourse',
    featured: true,
    caseStudy: '#mocourse',
    title: 'MoCourse — Arabic E-Learning Platform',
    summary:
      'A complete online-course platform for Egyptian teachers and students: courses, timed exams, certificates and transfer-based subscriptions. Built end to end — NestJS and PostgreSQL API, Angular front end.',
    description:
      'MoCourse is an Arabic e-learning platform I built end to end. A teacher creates a course from sections and lessons, writes timed exams from a question bank, and approves the students who transfer the subscription money. A student browses by subject and grade, watches the lessons, takes the exams, follows their progress and gets a verifiable certificate when they finish. The API is NestJS on PostgreSQL with TypeORM and JWT role guards; the interface is Angular, fully right to left in Egyptian Arabic.',
    role: 'Solo build: the NestJS API, the PostgreSQL schema and the Angular front end.',
    stack: ['NestJS', 'PostgreSQL', 'TypeORM', 'Angular', 'TypeScript', 'Tailwind CSS'],
    features: [
      'Four roles — student, teacher, assistant and admin — each with its own dashboard and permissions',
      'Courses made of sections and lessons (video, PDF or text) with per-student progress',
      'Timed exams with automatic grading, plus a question bank reused across exams',
      'Digital certificates with a verification number and a printable page',
      'Transfer-based subscriptions: the student sends the money, uploads the receipt, the teacher approves',
      'Platform commission tracked per teacher, with payouts and reports',
    ],
    challenges:
      'The payment flow was the real design problem. There is no card gateway: a student transfers money to the teacher\'s wallet or bank account, uploads a photo of the receipt, and waits for a decision. So a subscription had to behave like a small state machine — pending, approved, rejected — with the receipt as evidence, and the teacher needed a review screen that shows every transfer with enough context to decide quickly. On the API that meant role guards strict enough that a teacher can only ever see their own transfers. The second challenge was keeping one Angular app readable across four roles and 77 routes: one folder per role, one service per domain area, shared components in a single place.',
    images: [
      './images/work/MoCourse/courses.webp',
      './images/work/MoCourse/course-detail.webp',
      './images/work/MoCourse/course-builder.webp',
      './images/work/MoCourse/question-bank.webp',
      './images/work/MoCourse/login.webp',
    ],
    github: 'https://github.com/Ma7moud-02003/MoCourse',
    githubFrontend: 'https://github.com/Ma7moud-02003/MoCourse-Frontend',
    link: 'https://mocourse-frontend.pages.dev',
  },

  {
    id: 'fixit',
    title: 'FixIt — Handyman Booking Platform',
    summary: 'Graduation project connecting homeowners with verified handymen for on-demand repair services.',
    description:
      'FixIt is a service-marketplace platform built as my graduation project. It connects people who need home repairs with nearby handymen, handling service browsing, booking requests, and provider profiles in a clean, responsive interface.',
    role: 'Built the complete front-end: routing, state handling, and UI architecture.',
    stack: ['Angular', 'TypeScript', 'Tailwind CSS', 'RxJS', 'Firebase'],
    features: [
      'Service category browsing with search and filtering',
      'Handyman profile pages with ratings and contact details',
      'Booking request flow with form validation',
      'Fully responsive layout across mobile, tablet, and desktop',
    ],
    challenges:
      'Coordinating multiple data relationships (users, services, bookings) on the front end while keeping components small and reusable was the main challenge — solved by structuring shared services and typed interfaces around each domain entity.',
    images: [
      './images/work/Fixit/1 (1).png',
      './images/work/Fixit/1 (2).png',
      './images/work/Fixit/1 (3).png',
      './images/work/Fixit/1 (4).png',
      './images/work/Fixit/1 (5).png',
      './images/work/Fixit/1 (6).png',
      './images/work/Fixit/1 (7).png',
    ],
    github: 'https://github.com/Ma7moud-02003/FixIt',
    link: 'https://fix-it-bay.vercel.app/',
  },

  {
    id: 'hefza',
    lang: 'ar',
    title: 'حفظه — منصة القرآن الكريم',
    summary: 'منصة متكاملة لقراءة القرآن الكريم وحفظه مع عرض التفسير في واجهة بسيطة وسهلة الاستخدام.',
    description:
      'تطبيق قرآن كريم تم تطويره باستخدام Angular وFirebase، يوفر تجربة سلسة لقراءة القرآن الكريم، تصفح السور، عرض التفسير، والتنقل السريع بين الآيات، مع تصميم متجاوب يعمل بكفاءة على مختلف الأجهزة.',
    role: 'قمت بتصميم وتطوير التطبيق بالكامل، بدءًا من واجهات المستخدم وحتى ربط البيانات باستخدام Firebase وتحسين تجربة الاستخدام.',
    stack: ['Angular', 'TypeScript', 'Firebase', 'Bootstrap'],
    features: [
      'عرض القرآن الكريم كاملًا',
      'إظهار تفسير الآيات',
      'التنقل السريع بين السور والآيات',
      'تصميم متجاوب يدعم جميع الأجهزة',
      'واجهة قراءة مريحة وسهلة الاستخدام',
      'إدارة البيانات وربطها باستخدام Firebase',
    ],
    challenges:
      'كان التحدي الرئيسي هو تحسين أداء تحميل بيانات القرآن الكريم والتفسير مع الحفاظ على سرعة التنقل بين السور والآيات، وتم ذلك من خلال تنظيم البيانات وتقليل عمليات التحميل غير الضرورية.',
    images: [
      './images/work/Quran/main.png',
      './images/work/Quran/1.png',
      './images/work/Quran/2.png',
      './images/work/Quran/3.png',
      './images/work/Quran/4.png',
    ],
    github: 'https://github.com/Ma7moud-02003/Hefzehh',
    link: 'https://ramadan-beta-taupe.vercel.app/',
  },

  {
    id: 'burgur',
    title: 'Burgur — Restaurant Ordering Site',
    summary: 'A dynamic restaurant website with a live menu and a smooth, responsive ordering experience.',
    description:
      'A customer-facing restaurant site built with Angular, Tailwind CSS, and Firebase. It features a real-time menu, category navigation, and a responsive design tuned for both desktop browsing and mobile ordering.',
    role: 'Designed and built the full customer-facing application, including data integration with Firebase.',
    stack: ['Angular', 'Tailwind CSS', 'Firebase'],
    features: [
      'Real-time menu updates powered by Firestore',
      'Category-based navigation with smooth transitions',
      'Mobile-first ordering flow',
      'Reusable component library for menu cards and modals',
    ],
    challenges:
      'Keeping the menu in sync in real time without over-fetching required careful use of Firestore listeners scoped to the active category rather than the whole collection.',
    images: [
      './images/work/Burgur/main.png',
      './images/work/Burgur/1.png',
      './images/work/Burgur/2.png',
      './images/work/Burgur/3.png',
      './images/work/Burgur/4.png',
      './images/work/Burgur/5.png',
      './images/work/Burgur/6.png',
    ],
    // Repo is private, so a public link would 404 for visitors. The button is hidden until it is public.
    github: null,
    link: 'https://burgur-nu.vercel.app/User',
  },

  {
    id: 'furnizone',
    title: 'FurniZone — Furniture E-Commerce Platform',
    summary:
      'A full-featured furniture e-commerce platform with a customer storefront and an advanced admin dashboard.',
    description:
      'FurniZone is a graduation project developed as part of the Digital Egypt Pioneers Initiative (DEPI). Built collaboratively with my team, the platform provides a complete online furniture shopping experience, including product browsing, secure authentication, order management, and a powerful admin dashboard for managing the entire store.',
    role:
      'Collaborated with the team to develop both the customer-facing platform and the admin dashboard, contributing to frontend development, Firebase integration, and core application features.',
    stack: ['Angular', 'ASP.NET Core', 'MongoDB', 'TypeScript', 'Tailwind CSS'],
    features: [
      'User authentication',
      'Product categories and advanced search',
      'Shopping cart and checkout system',
      'Wishlist functionality',
      'Order management and tracking',
      'Product reviews and ratings',
      'Responsive design for all devices',
      'Comprehensive admin dashboard',
      'Product, category, and inventory management',
      'Real-time database synchronization',
    ],
    challenges:
      'One of the main challenges was coordinating development across multiple team members while maintaining a consistent architecture and integrating customer and admin features into a seamless, scalable application.',
    images: [
      './images/work/FurniZone/main.png',
      './images/work/FurniZone/1.png',
      './images/work/FurniZone/2.png',
      './images/work/FurniZone/3.png',
      './images/work/FurniZone/4.png',
      './images/work/FurniZone/5.png',
      './images/work/FurniZone/6.png',
      './images/work/FurniZone/7.png',
      './images/work/FurniZone/8.png',
      './images/work/FurniZone/9.png',
      './images/work/FurniZone/10.png',
      './images/work/FurniZone/11.png',
      './images/work/FurniZone/12.png',
      './images/work/FurniZone/13.png',
      './images/work/FurniZone/14.png',
      './images/work/FurniZone/15.png',
      './images/work/FurniZone/16.png',
    ],
    github: 'https://github.com/Basant-Ali/FurniZone',
    link: 'https://furni-zone-jp6e.vercel.app/home',
  },

  {
    id: 'burgur-admin',
    title: 'Burgur — Admin Dashboard',
    summary: 'An internal dashboard for managing menu items, orders, and customer data for the Burgur platform.',
    description:
      'The companion admin panel for the Burgur restaurant platform. Built with Angular, Tailwind CSS, and Firebase, it gives staff a single interface to manage the live menu, track incoming orders, and review customer activity.',
    role: 'Built the dashboard UI, the menu/order management screens, and the Firebase data layer.',
    stack: ['Angular', 'Tailwind CSS', 'Firebase'],
    features: [
      'CRUD interface for menu items with image uploads',
      'Order tracking view with status updates',
      'Customer activity overview',
      'Role-gated admin login',
    ],
    challenges:
      'Designing a data layer that two separate Angular apps (customer site + admin panel) could both read and write safely meant being deliberate about Firestore security rules and data shape.',
    images: [
      './images/work/burgur_admin/main.png',
      './images/work/burgur_admin/1.png',
      './images/work/burgur_admin/2.png',
      './images/work/burgur_admin/3.png',
      './images/work/burgur_admin/4.png',
      './images/work/burgur_admin/5.png',
      './images/work/burgur_admin/6.png',
    ],
    // Repo is private, so a public link would 404 for visitors. The button is hidden until it is public.
    github: null,
    link: 'https://myburgur.netlify.app/Admin-Login',
  },
];

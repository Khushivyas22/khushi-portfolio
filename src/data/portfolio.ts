export interface MicroserviceSpec {
  name: string
  port: number
  basePath: string
  db: string
  feign: string[]
  role: string
}

export interface ArchitectureTier {
  tier: string
  label: string
  services: string[]
  note: string
}

export interface ProjectCaseStudy {
  id: 'ampway' | 'rental'
  index: string
  title: string
  subtitle: string
  year: string
  category: string
  coverImage: string
  detailImage: string
  summary: string
  githubUrl: string
  /** Optional: paste your deployed UI preview URL (e.g. 'https://your-app.vercel.app') */
  liveUrl: string
  highlights: string[]
  stack: string[]
  dbStrategy: string
  serviceCount: number
  metrics: Array<{ label: string; value: string }>
  services: MicroserviceSpec[]
  tiers: ArchitectureTier[]
  decisions: Array<{ title: string; detail: string }>
  roadmap: string[]
}

export const PROFILE = {
  name: 'Khushi Vyas',
  monogram: 'KV',
  role: 'Java Developer',
  location: 'Indore, India',
  availability: "B.Tech CS '27 · Open to Java Developer Roles",
  headlineLead: 'Building reliable',
  headlineItalic: 'Java applications',
  headlineEnd: 'and clean Spring Boot backends.',
  intro:
    'Computer Science undergraduate at IPS IES Academy, Indore, focused on Core Java, OOP, Spring Boot, Spring MVC, REST APIs, and MySQL — building structured backend applications for real-world workflows.',
  githubUrl: 'https://github.com/Khushivyas22',
  email: 'vyaskhushi2222@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/khushi-vyas-bb7345280',
  resumeUrl: '/Khushi_Vyas_Resume.pdf',
  aboutParagraphs: [
    'I enjoy turning real-world requirements into clean, well-structured Java applications — from Core Java and OOP fundamentals to Spring MVC, JSP/Servlets, JDBC, and Spring Boot REST APIs backed by MySQL.',
    'On larger projects like EV Charging and Vehicle Rental, I organized the backend into modular Spring Boot services using Eureka and OpenFeign so each business domain stays easy to maintain and scale.',
  ],
}

export const AT_A_GLANCE = [
  { value: 'Java 21', label: 'Core Java, OOP & Collections foundation' },
  { value: 'Spring', label: 'Spring Boot, Spring MVC, JPA & Hibernate' },
  { value: '4', label: 'End-to-end Java projects built & documented' },
  { value: 'MySQL', label: 'Relational schema design, JDBC & JPA' },
]

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'ampway',
    index: '01',
    title: 'Ampway — EV Charging Platform',
    subtitle: '8 Spring Boot microservices, 7 isolated MySQL DBs, Eureka & OpenFeign',
    year: '2026',
    category: 'Spring Boot · Microservices',
    coverImage: '/images/ampway-cover.jpg',
    detailImage: '/images/ampway-detail.jpg',
    summary:
      'A distributed EV charging slot booking backend engineered with 8 decoupled Spring Boot 4.2.1 (Java 21) microservices, 7 isolated MySQL databases (database-per-service), Netflix Eureka discovery, and 12 OpenFeign validation links — accompanied by a lightweight web interface for end-to-end review.',
    githubUrl: 'https://github.com/Khushivyas22/ev-charging-platform',
    liveUrl: '',
    highlights: [
      '8 Spring Boot 4.2.1 (Java 21) services registered in Netflix Eureka (:8761)',
      'True database-per-service isolation using 7 separate MySQL schemas',
      '12 OpenFeign validation links preventing orphaned bookings, sessions, bills & reviews',
      'Server-side LocalDate.now() stamping on booking, billing, and feedback records',
      'Standardized REST CRUD contract across all 7 domain services',
    ],
    stack: [
      'Java 21',
      'Spring Boot 4.2.1',
      'Eureka',
      'OpenFeign',
      'Spring Data JPA',
      'Hibernate',
      'MySQL (7 DBs)',
      'REST APIs',
      'Maven',
    ],
    dbStrategy: '7 isolated MySQL databases (one per domain service)',
    serviceCount: 8,
    metrics: [
      { label: 'Services', value: '8' },
      { label: 'MySQL DBs', value: '7' },
      { label: 'Feign Links', value: '12' },
    ],
    services: [
      {
        name: 'eureka-server',
        port: 8761,
        basePath: '/',
        db: 'In-memory',
        feign: [],
        role: 'Service discovery & registry',
      },
      {
        name: 'user-service',
        port: 8081,
        basePath: '/users',
        db: 'ev_user_db',
        feign: [],
        role: 'Driver profiles & city directory',
      },
      {
        name: 'vehicle-service',
        port: 8082,
        basePath: '/vehicles',
        db: 'ev_vehicle_db',
        feign: ['user-service'],
        role: 'Vehicle records & connector specs',
      },
      {
        name: 'station-service',
        port: 8083,
        basePath: '/stations',
        db: 'ev_station_db',
        feign: [],
        role: 'Charging hubs, kW ratings & tariffs',
      },
      {
        name: 'slot-booking-service',
        port: 8084,
        basePath: '/slot-bookings',
        db: 'ev_slot_booking_db',
        feign: ['user', 'vehicle', 'station'],
        role: 'Time-slot reservations',
      },
      {
        name: 'charging-session-service',
        port: 8085,
        basePath: '/sessions',
        db: 'ev_session_db',
        feign: ['slot-booking', 'vehicle', 'station'],
        role: 'Energy (kWh) & duration lifecycle',
      },
      {
        name: 'billing-service',
        port: 8086,
        basePath: '/bills',
        db: 'ev_billing_db',
        feign: ['user', 'charging-session'],
        role: 'Invoices & payment status',
      },
      {
        name: 'feedback-service',
        port: 8087,
        basePath: '/feedbacks',
        db: 'ev_feedback_db',
        feign: ['user', 'station', 'charging-session'],
        role: 'Verified session reviews & ratings',
      },
    ],
    tiers: [
      {
        tier: '01',
        label: 'Core Entities',
        services: ['user-service :8081', 'station-service :8083'],
        note: 'Independent services with no outbound Feign dependencies',
      },
      {
        tier: '02',
        label: 'Vehicle Assets',
        services: ['vehicle-service :8082'],
        note: 'Validates driver ownership via user-service',
      },
      {
        tier: '03',
        label: 'Booking & Energy',
        services: ['slot-booking-service :8084', 'charging-session-service :8085'],
        note: 'Coordinates slots, plugs & kWh session data',
      },
      {
        tier: '04',
        label: 'Settlement & Trust',
        services: ['billing-service :8086', 'feedback-service :8087'],
        note: 'Handles billing settlement and verified reviews',
      },
    ],
    decisions: [
      {
        title: 'Database-per-service isolation (7 MySQL schemas)',
        detail:
          'Each domain microservice owns its own dedicated MySQL schema (ev_user_db through ev_feedback_db), preventing tight table-level coupling and ensuring services communicate exclusively over REST via OpenFeign.',
      },
      {
        title: 'Strict cross-service existence validation via OpenFeign',
        detail:
          'Before persisting bookings, sessions, bills, or feedback, services verify referenced IDs against upstream services registered in Eureka and return HTTP 404 when any dependent record is missing.',
      },
      {
        title: 'Server-side date stamping & consistent REST contracts',
        detail:
          'bookingDate, billingDate, and feedbackDate are assigned server-side with LocalDate.now() on POST and PUT. All 7 domain services expose uniform GET, GET/{id}, POST, PUT/{id}, and DELETE/{id} routes.',
      },
    ],
    roadmap: [
      'Spring Cloud Gateway single entry point & unified CORS policy',
      'Spring Security with JWT authentication & Driver / Admin roles',
      'Docker Compose orchestration for one-command local startup',
      'Integration tests covering OpenFeign client boundaries',
    ],
  },
  {
    id: 'rental',
    index: '02',
    title: 'Vehicle Rental Platform',
    subtitle: '8 Spring Boot microservices, Eureka discovery & 9 OpenFeign validation edges',
    year: '2026',
    category: 'Spring Boot · Microservices',
    coverImage: '/images/rental-cover.jpg',
    detailImage: '/images/rental-detail.jpg',
    summary:
      'A multi-service vehicle rental backend built with 8 Spring Boot 4.2.0 / 4.2.1 (Java 21) microservices, Netflix Eureka discovery, and 9 OpenFeign validation links managing customers, fleet, drivers, bookings, payments, trips, and feedback — paired with a clean web console for testing workflows.',
    githubUrl: 'https://github.com/Khushivyas22/vehicle-rental-platform',
    liveUrl: '',
    highlights: [
      '8 Spring Boot 4.2.0 / 4.2.1 (Java 21) services registered in Netflix Eureka (:8761)',
      '9 OpenFeign validation edges resolved by Eureka service names (no hardcoded URLs)',
      'Supports both @RequestBody JSON and @RequestParam form-encoded endpoints',
      'Transparent schema tradeoff documentation vs. Ampway database-per-service design',
    ],
    stack: [
      'Java 21',
      'Spring Boot 4.2',
      'Eureka',
      'OpenFeign',
      'Spring Data JPA',
      'Hibernate',
      'MySQL',
      'REST APIs',
      'Maven',
    ],
    dbStrategy: 'Shared MySQL schema (vehicle) across 7 domain services',
    serviceCount: 8,
    metrics: [
      { label: 'Services', value: '8' },
      { label: 'MySQL DB', value: '1' },
      { label: 'Feign Links', value: '9' },
    ],
    services: [
      {
        name: 'eureka-server',
        port: 8761,
        basePath: '/',
        db: 'In-memory',
        feign: [],
        role: 'Service discovery & registry',
      },
      {
        name: 'customer-service',
        port: 8080,
        basePath: '/customer',
        db: 'vehicle',
        feign: [],
        role: 'Customer accounts (JSON body)',
      },
      {
        name: 'vehicle-service',
        port: 8081,
        basePath: '/vehicle',
        db: 'vehicle',
        feign: [],
        role: 'Rental fleet inventory (JSON body)',
      },
      {
        name: 'driver-service',
        port: 8082,
        basePath: '/driver',
        db: 'vehicle',
        feign: [],
        role: 'Driver records (JSON body)',
      },
      {
        name: 'booking-service',
        port: 8083,
        basePath: '/booking',
        db: 'vehicle',
        feign: ['vehicle', 'customer'],
        role: 'Reservation lifecycle (@RequestParam POST)',
      },
      {
        name: 'payment-service',
        port: 8084,
        basePath: '/payment',
        db: 'vehicle',
        feign: ['booking', 'customer'],
        role: 'Rental payment tracking (@RequestParam)',
      },
      {
        name: 'trip-service',
        port: 8085,
        basePath: '/trip',
        db: 'vehicle',
        feign: ['vehicle', 'driver'],
        role: 'Trip dispatch & logs (@RequestParam)',
      },
      {
        name: 'feedback-service',
        port: 8086,
        basePath: '/feedback',
        db: 'vehicle',
        feign: ['trip', 'booking', 'customer'],
        role: 'Post-trip ratings (@RequestParam)',
      },
    ],
    tiers: [
      {
        tier: '01',
        label: 'Master Data',
        services: ['customer-service :8080', 'vehicle-service :8081', 'driver-service :8082'],
        note: 'Core JSON CRUD entities with no outbound Feign calls',
      },
      {
        tier: '02',
        label: 'Bookings',
        services: ['booking-service :8083'],
        note: 'Validates vehicle & customer existence before booking',
      },
      {
        tier: '03',
        label: 'Execution & Billing',
        services: ['payment-service :8084', 'trip-service :8085'],
        note: 'Coordinates driver dispatch & payment confirmation',
      },
      {
        tier: '04',
        label: 'Feedback Loop',
        services: ['feedback-service :8086'],
        note: 'Links customer ratings to verified trips & bookings',
      },
    ],
    decisions: [
      {
        title: 'Shared schema vs. database-per-service tradeoff',
        detail:
          'Unlike Ampway (7 isolated schemas), this project uses a shared MySQL schema (vehicle) across domain services — intentionally documented with migration toward isolated schemas on the roadmap.',
      },
      {
        title: 'Mixed request-binding REST contracts',
        detail:
          'Master data services (customer, vehicle, driver) bind JSON via @RequestBody, while transactional services (booking, payment, trip, feedback) accept @RequestParam form inputs on create.',
      },
      {
        title: 'Service-name resolution without hardcoded URLs',
        detail:
          'Every Feign client resolves upstream targets dynamically via Netflix Eureka application names instead of hardcoded localhost ports, preparing the system for containerized scaling.',
      },
    ],
    roadmap: [
      'Migrate from shared MySQL schema to database-per-service isolation',
      'Add Spring Security with JWT authentication & role authorization',
      'Introduce Spring Cloud Gateway & unified CORS configuration',
      'Add Docker Compose & automated CI tests across services',
    ],
  },
]

export const SKILL_GROUPS = [
  {
    title: 'Core Java & Languages',
    items: [
      'Java 21',
      'OOP Concepts',
      'Collections & Core Java',
      'C / C++',
      'JavaScript',
    ],
  },
  {
    title: 'Spring & Backend',
    items: [
      'Spring Boot 4.x',
      'Spring Cloud Eureka',
      'OpenFeign',
      'Spring Data JPA',
      'Hibernate',
      'Spring MVC',
      'REST API Design',
      'JSP, Servlets & JDBC',
    ],
  },
  {
    title: 'Databases & Architecture',
    items: [
      'MySQL',
      'Database-per-Service',
      'Shared vs. Isolated Schemas',
      'Inter-Service Validation',
      'Service Discovery',
      'API Proxying & CORS',
      'JSON & Form Contracts',
    ],
  },
  {
    title: 'Servers & Tooling',
    items: [
      'Maven',
      'Apache Tomcat',
      'GlassFish Server',
      'Git & GitHub',
      'Postman',
      'NetBeans IDE',
      'Eclipse / STS',
      'VS Code',
      'HTML, CSS & React (basic)',
    ],
  },
]

export const EDUCATION = [
  {
    degree: 'B.Tech in Computer Science & Technology',
    institution: 'IPS IES Academy, Indore',
    meta: 'CGPA: 7.8 · Class of 2027',
  },
  {
    degree: 'Senior Secondary (XII — Science)',
    institution: 'Emerald Public School',
    meta: '72% · 2023',
  },
  {
    degree: 'Secondary Education (X)',
    institution: 'Emerald Public School',
    meta: '60% · 2021',
  },
]

export const OTHER_REPOS = [
  {
    name: 'AgroTech — Agriculture Tools Rental System',
    tech: 'Java · Spring MVC · MySQL · HTML · CSS · JS',
    description:
      'Web platform connecting farmers and tool owners to list and rent agricultural equipment digitally, reducing costs and saving time.',
    url: 'https://github.com/Khushivyas22/AgroTech',
  },
  {
    name: 'SmartExam — Online Examination System',
    tech: 'Java · JSP · Servlets · MySQL · HTML · CSS · JS',
    description:
      'Web-based exam portal enabling administrators to manage users and question banks while students take exams online with instant results.',
    url: 'https://github.com/Khushivyas22',
  },
]

// All the text and links on the site live here.

// Set NEXT_PUBLIC_SITE_URL to your own domain once you have one.
// On Vercel the production address is picked up automatically.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000")
).replace(/\/$/, "");

export const person = {
  name: "Prakhar Bhawsar",
  role: "Full-Stack Developer",
  // Typed one after another under your name. Keep each under about 28
  // characters so it stays on one line on small phones.
  whatIDo: [
    "Building reliable backends",
    "Designing clean interfaces",
    "Shipping complete web apps",
  ],
  // Used on the image people see when your link is shared
  headline: "Building Go services and the web apps on top of them.",
  intro:
    "Full-stack developer with 1.5+ years of experience, skilled in writing APIs in Go, designing PostgreSQL databases, and building responsive interfaces with TypeScript and Svelte.",
  email: "bhawsarprakhar2003@gmail.com",
  photo: "/prakhar-bhawsar-square.jpg",
  // Put a PDF in /public and add its path here (for example "/resume.pdf")
  // to show the "Download resume" link.
  resumeUrl: "",
};

// An icon appears in the navbar only when its url is filled in.
export const socials = [
  {
    id: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/prakhar-bhawsar-developer16/",
  },
  { id: "github", label: "GitHub", url: "https://github.com/prakhar-001" },
  { id: "x", label: "X", url: "" },
  { id: "instagram", label: "Instagram", url: "" },
];

export const navItems = [
  { id: "experience", title: "Experience" },
  { id: "skills", title: "Skills" },
  { id: "projects", title: "Projects" },
  { id: "contact", title: "Contact" },
];

export const experience = [
  {
    company: "Codesmith",
    url: "https://codesmithdev.com",
    linkedin: "https://www.linkedin.com/company/codesmithdev/",
    logo: "/logos/codesmith.svg",
    period: "December 2024 to now",
    roles: [
      { title: "Associate Software Developer", period: "July 2025 to now" },
      { title: "Trainee Software Developer", period: "Until June 2025" },
    ],
    // summary and work are always visible; points open on click
    projects: [
      {
        name: "Edopia",
        summary: "Learning platform for schools",
        work: "Built assessments, grading and the class leaderboard",
        points: [
          "Owned the assessment workflow from the database to the student and admin screens: 6 question types, validation, automatic and teacher grading.",
          "Wrote a scheduled worker that ranks the top 10 students in each class and emails only new entrants.",
          "Created an API that returns submission statistics for many exercises from one grouped SQL query.",
          "Automated course syncing from Notion with GitHub Actions, including images, video and forms.",
        ],
      },
      {
        name: "Fareon",
        summary: "Study platform for a connected headset",
        work: "Built the device service, image review and user management",
        points: [
          "Designed the schema and API for the device service and built its 8 RPCs for connections, phone history and firmware.",
          "Verified every firmware build against its SHA-512 hash before storing it.",
          "Built session image review from database to screen, with at most 2 reviews per image and access limited by study site.",
          "Built user management for the admin dashboard, from the API to the interface.",
        ],
      },
      {
        name: "Wauld",
        summary: "Digital credential platform",
        work: "Added role-based access, onboarding and the recipients portal",
        points: [
          "Added role-based authorization to 30+ RPCs across 5 Go services, with tests.",
          "Built onboarding that creates an account, workspace and owner role in one transaction.",
          "Built the credential event history and recipient notes, including their database migrations.",
          "Developed the recipients portal in Svelte and tested it with Playwright.",
        ],
      },
      {
        name: "Alta",
        summary: "Quote form for a language services company",
        work: "Built form steps, CRM integrations and analytics",
        points: [
          "Built multi-step flows that change with each visitor’s industry and service.",
          "Extended the HubSpot and Gravity Forms integrations with test details, industry and campaign source.",
          "Updated the quote pricing to calculate cost by language tier and test type.",
          "Added analytics events covering 12 form steps.",
        ],
      },
    ],
  },
];

export const education = {
  // Change to true to show the Education section again
  show: false,
  degree: "B.Tech, Computer Science Engineering",
  school: "Indian Institute of Information Technology, Bhopal",
  period: "2021 to 2025",
};

export const techStack = [
  {
    group: "Backend",
    items: [
      "Golang",
      "Python",
      "gRPC",
      "ConnectRPC",
      "Protocol Buffers",
      "REST APIs",
      "Node.js",
      "Express.js",
    ],
  },
  {
    group: "Frontend",
    items: [
      "TypeScript",
      "JavaScript",
      "Svelte",
      "SvelteKit",
      "Vue",
      "React",
      "Next.js",
      "Tailwind CSS",
      "StyleX",
    ],
  },
  {
    group: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Ent ORM", "SQLC"],
  },
  {
    group: "Tools",
    items: [
      "Docker",
      "Git",
      "GitHub Actions",
      "Buf",
      "Typst",
      "Figma",
      "Storybook",
      "Playwright",
    ],
  },
];

export const personalProjects = [
  {
    name: "Dukan",
    description:
      "An online store with product search, wishlists, coupons and orders, plus an admin role to manage them.",
    id: "dukan",
    code: "https://github.com/prakhar-001/mern-ecommerce-frontend-nextJS",
  },
  {
    name: "Expense Tracker",
    description:
      "Tracks income and spending by category and charts each month. Every user sees only their own data.",
    id: "expense-tracker",
    code: "https://github.com/prakhar-001/expense-tracker-frontend",
  },
];

// Months are "YYYY-MM". A role with `end: null` is the current one, and its length counts up to today.
export type ExperienceProduct = {
  name: string;
  url: string;
  about: string;
  highlights: string[];
};

export type ExperienceRole = {
  id: string;
  title: string;
  company: string;
  start: string;
  end: string | null;
  location: string;
  summary: string;
  // One line that stays visible while the role is collapsed.
  teaser: { label: string; text: string };
  // Bullets for roles that aren't split into products.
  highlights?: string[];
  products?: ExperienceProduct[];
  note?: string;
  tech: string[];
};

// The month this list was last updated. The server render and the first browser render treat it as
// "now" so they match; the real current month replaces it right after the page loads.
export const EXPERIENCE_AS_OF = "2026-12";

// Newest first.
export const experience: ExperienceRole[] = [
  {
    id: "skookum",
    // \u00a0 is a non-breaking space, so the "I" never wraps onto a line of its own.
    title: "Software Development Engineer\u00a0I",
    company: "Skookum Infotech LLP",
    start: "2026-05",
    end: null,
    location: "Remote",
    summary:
      "I build Stone Suite, a multi-tenant CRM/ERP for stone fabricators, owning features end to end from the UI and APIs to the database, security, and deployment.",
    teaser: { label: "Built", text: "AI report builder · 6 integrations incl. Stripe & Square payments · 2D/3D Design Studio" },
    // Strongest first: most readers only take in the top few.
    highlights: [
      "Built an AI report builder that turns a plain-English request into a working report. The model never writes SQL or sees customer data, and every result respects the user's permissions",
      "Built six integrations (QuickBooks, HubSpot, Salesforce, Ramp, Stripe, and Square) with OAuth 2.0, encrypted tokens, verified webhooks, and two-way background sync, so customers can pay invoices online and they mark themselves paid",
      "Created the Design Studio, an in-browser countertop editor with a 3D view, undo/redo, version history, and PDF export, so fabricators can draft jobs without separate CAD software",
      "Strengthened security with two-step login, Microsoft and Okta single sign-on, role-based access, and a scanner that flags duplicate bills, self-approvals, and unbalanced journals",
      "Implemented inventory allocation with stock reservation, backorders, and draft purchase orders for shortages, safe against double-booking when orders land at the same time",
      "Delivered sales and purchasing workflows with configurable approval chains, a reporting suite from sales and CRM to Profit & Loss, and a Communication tab that files incoming emails and attachments onto the matching record",
      "Deployed on Fly.io and Cloudflare Pages through GitHub Actions and Azure DevOps, with hourly health checks and email alerts",
    ],
    tech: [
      "Go",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Three.js",
      "Stripe",
      "Square",
      "Webhooks",
      "SAML/SSO",
      "Next.js",
      "Node.js",
      "Docker",
      "Fly.io",
      "Cloudflare Pages",
      "GitHub Actions",
      "Azure DevOps",
      "Claude Code",
    ],
  },
  {
    id: "bytelock",
    title: "Junior Software Developer",
    company: "Bytelock Digital Solutions",
    start: "2025-08",
    end: "2026-04",
    location: "Remote",
    summary:
      "I joined as an intern and was promoted to full-time, working across three live SaaS products on access control, payments, email, and a desktop app.",
    teaser: { label: "Products", text: "aQuafleet360 · JobConnect · RecruiterHub" },
    products: [
      {
        name: "aQuafleet360",
        url: "https://aquafleet360.com",
        about: "Fleet platform used on ships",
        highlights: [
          "Implemented role-based access control (RBAC), so each user only sees and does what their role allows",
          "Built the Electron desktop app from scratch and made it work on ships with poor internet",
          "Integrated Authorize.net payments and automated setup, so each paying company gets its own database",
          "Set up the Haraka SMTP email server",
        ],
      },
      {
        name: "JobConnect",
        url: "https://job-connect.ca",
        about: "Job search and hiring platform with smart matching",
        highlights: [
          "Integrated Authorize.net payments and built the subscription system",
          "Fetched matching candidates for each job through APIs",
          "Integrated Haraka SMTP email, maintained Python scripts, and fixed bugs",
        ],
      },
      {
        name: "RecruiterHub",
        url: "https://recruiterhub.ai",
        about: "AI-powered recruiting platform",
        highlights: [
          "Implemented most of the recruiter module",
          "Integrated resume-based candidate matching and candidate sourcing",
          "Built team configuration for recruiting companies, plus Python scripts and API integrations",
        ],
      },
    ],
    note: "I also took part in deployments and code reviews.",
    tech: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express",
      "Electron",
      "PostgreSQL",
      "CouchDB",
      "Docker",
      "Python",
      "Adminer",
      "GitHub",
    ],
  },
  {
    id: "luminar",
    title: "MERN Stack Developer Intern",
    company: "Luminar Technolab",
    start: "2025-01",
    end: "2025-07",
    location: "Kochi, Kerala · On-site",
    summary: "An intensive six-month training program where I learned how a web application works end to end.",
    teaser: { label: "Built", text: "Full-stack apps with React, Node.js, Express, and MongoDB" },
    highlights: [
      "Built full-stack apps with React, Node.js, Express, and MongoDB",
      "Designed REST APIs and added user login with JWT authentication",
      "Learned how the frontend, backend, and database fit together",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
  },
];

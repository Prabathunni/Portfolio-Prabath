// Months are "YYYY-MM". A role with `end: null` is the current one, and its length counts up to today.
export type ExperienceProduct = {
  name: string;
  // Leave out for a product with no public page; its name then shows without a link.
  url?: string;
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
      "I build Stone Suite, our multi-tenant CRM/ERP for stone fabricators, owning features end to end from the UI and APIs to the database, security, and deployment.",
    teaser: { label: "Products", text: "Stone Suite · Client website platform" },
    products: [
      {
        name: "Stone Suite",
        about: "CRM/ERP for stone fabricators, from first lead to installed countertop",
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
      },
      {
        name: "Client website platform",
        about: "One shared admin app that runs the content of every client website",
        highlights: [
          "Built a multi-tenant content backend on Cloudflare Workers, so each client edits their own site from one admin app",
          "Stored content in Postgres with a KV read-through cache and R2 for images, plus session login and an unsaved-changes guard in the editor",
          "Built a shared email API with per-site rate limits that delivers the contact forms of every client site",
        ],
      },
    ],
    note: "I also built client marketing sites, including Venmer Tech, Valkon Global, Elevation Stone, and the Stone Suite landing page.",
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
      "Cloudflare Workers",
      "Hono",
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
      "I joined as an intern and was promoted to full-time, working across two live SaaS products on access control, payments, recruiting, email, and a desktop app.",
    teaser: { label: "Products", text: "aQuafleet360 · JobConnect" },
    products: [
      {
        name: "aQuafleet360",
        url: "https://aquafleet360.com",
        about: "Fleet platform used on ships",
        highlights: [
          "Built the Electron desktop app from scratch. It works offline on ships, syncs when the connection returns, and updates itself by downloading only what changed",
          "Implemented role-based access tied to the modules each company buys, so permission changes apply right away without a page refresh",
          "Integrated Authorize.net payments and automated setup, so each paying company gets its own database",
          "Built the supplier portal with quote requests (taxes, duties, side-by-side comparison, PDF export), inventory tracking, and Excel bulk import",
          "Added a form builder with approvals, in-app chat, and sales opportunities with discount approvals",
          "Set up the Haraka SMTP server to receive email and pass it to the backend through webhooks",
        ],
      },
      {
        name: "JobConnect",
        url: "https://job-connect.ca",
        about: "Job search and hiring platform with smart matching",
        highlights: [
          "Integrated Authorize.net payments and built the subscription system",
          "Built most of the recruiter dashboard and talent pool, sourcing outside candidates through People Data Labs and then ContactOut",
          "Let recruiters set their own matching weights and connected them to the Python matching service",
          "Delivered recruiter team invites, company profiles, shortlisting, application tracking, and a recruiter inbox",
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
      "PouchDB",
      "Authorize.net",
      "Haraka",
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

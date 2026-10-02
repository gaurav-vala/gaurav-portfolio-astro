type experiencesType = {
  companyName: string;
  companyDesignation: string;
  companyDesingation?: string;
  comapanyTimeline: string;
  comapanyLocation: string;
  skills: string[];
  comapanyBackground: string[];
  currentCompany: boolean;
};

export const experiences: experiencesType[] = [
  {
    companyName: "Infopulse Technology",
    companyDesignation: "Frontend Developer",
    comapanyTimeline: "Jun 2026 - present",
    comapanyLocation: "Ahmedabad, Gujarat",
    skills: [
      "JavaScript",
      "ReactJs",
      "NextJs",
      "TailwindCSS",
      "ShadCn",
      "Tanstack Ecosystem",
    ],
    comapanyBackground: [
      "Independently own frontend development for the core user-facing product, driving features from implementation through deployment.",
      "Build and maintain real-time, data-driven interfaces in a fast-paced environment, handling live data updates and complex user interactions",
    ],
    currentCompany: true,
  },
  {
    companyName: "Young India Publication",
    companyDesignation: "Contract Full Stack Developer",
    comapanyTimeline: "March 2026 – May 2026",
    comapanyLocation: "Ahmedabad, Gujarat",
    skills: [
      "Figma",
      "HTML/CSS",
      "JavaScript",
      "ReactJs",
      "NextJs",
      "TailwindCSS",
      "ShadCn",
      "MongoDB",
    ],
    comapanyBackground: [
      "Built and maintained scalable full-stack web applications using Next.js and React, delivering high-quality user experiences.",
      "Built the public-facing site with Astro.js, reaching 5,000+ monthly visitors, and a Next.js + MongoDB platform handling the manuscript lifecycle for Authors, Reviewers, and Admins, used by 560+ registered users.",
      "Integrated Cloudflare R2 for asset storage, Resend for email notifications, and Razorpay for payments, with responsive UI built in Tailwind CSS and ShadCN UI.",
    ],
    currentCompany: false,
  },
  {
    companyName: "Brainerhub Solutions",
    companyDesignation: "Web Designer/Developer",
    comapanyTimeline: "July 2023 - March 2026",
    comapanyLocation: "Ahmedabad, Gujarat",
    skills: [
      "Figma",
      "HTML/CSS",
      "JavaScript",
      "ReactJs",
      "NextJs",
      "Motion (Framer)",
      "TailwindCSS",
      "ShadCn",
    ],
    comapanyBackground: [
      "Built and maintained scalable full-stack web applications using Next.js and React, delivering high-quality user experiences.",
      "Collaborated closely with design and backend teams to translate requirements into robust, production-ready features.",
      "Improved application performance through code splitting, lazy loading, and caching strategies.",
      "Contributed to shared component libraries and internal tooling to streamline development workflows.",
    ],
    currentCompany: false,
  },
  {
    companyName: "WebOccult Technologies",
    companyDesignation: "Jr. Web Designer",
    comapanyTimeline: "August 2022 - July 2023",
    comapanyLocation: "Ahmedabad, Gujarat",
    skills: ["HTML/CSS", "SCSS", "JavaScript", "HubSpot"],
    comapanyBackground: [
      "Created pixel-perfect websites used by hundreds of global users.",
      "Worked directly with clients to understand needs and implement solutions.",
      "Managed team in multiple tight-deadline projects while delivering quality codebases on time.",
      "Worked on projects with changing requirements while exploring feasibility of on-hand tasks.",
    ],
    currentCompany: false,
  },
];

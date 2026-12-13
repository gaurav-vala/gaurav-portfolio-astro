type ProjectListType = {
    projectName: string;
    projectDescription: string;
    projectTech: string[];
    projectLiveLink?: string;
    projectGithubLink?: string;
    projectFeatured: boolean;
};
export const projectList: ProjectListType[] = [
    {
        projectName: "Shiori",
        projectDescription:
            "Built a fast, minimal personal bookmark and link manager PWA running on Cloudflare Workers. Features full-text search powered by SQLite FTS5 on Cloudflare D1, edge auto-tagging with Workers AI, Markdown/Obsidian bulk import and export, Web Share Target integration, and metadata scraping via a Hono API.",
        projectTech: [
            "AstroJS",
            "ReactJs",
            "Tailwind CSS",
            "Hono",
            "Cloudflare Workers",
            "Cloudflare D1",
            "Workers AI",
            "Drizzle ORM",
        ],
        projectLiveLink: "https://my.app-shiori.workers.dev/",
        projectGithubLink: "",
        projectFeatured: true,
    },
    {
        projectName: "Young India Publication - Main Site",
        projectDescription:
            "Developed the public-facing platform for the Publication, serving 3,000+ monthly visitors. Created a specialized book and chapter viewing system using Astro’s Content Collections and MDX for academic content. Integrated Cloudflare R2 for scalable asset storage and Razorpay to facilitate seamless payment processing. Leveraged React JS and ShadCN to build highly responsive UI components within the Astro framework.",
        projectTech: ["AstroJS", "Tailwind CSS", "Cloudflare R2", "Razorpay"],
        projectLiveLink: "https://www.youngindiapublication.in/",
        projectGithubLink: "",
        projectFeatured: true,
    },
    {
        projectName: "Young India Publication - Dashboard",
        projectDescription:
            "Built a portal to manage the lifecycle of research papers, providing dedicated dashboards for Admins, Authors, and Reviewers. Designed a multi-role workflow that allows authors to submit manuscripts, reviewers to leave feedback, and admins to oversee the entire publication process in one place. Created a centralized file-sharing system that lets researchers upload documents and share them with the editorial team for Review",
        projectTech: [
            "NextJs",
            "MongoDB",
            "Mongoose",
            "Redux/Redux Toolkit",
            "Resend Mail",
            "Cloudflare R2",
            "Razorpay",
        ],
        projectLiveLink: "https://www.dashboard.youngindiapublication.in/",
        projectGithubLink: "",
        projectFeatured: true,
    },
    {
        projectName: "Hokori Otaku's Collections",
        projectDescription:
            "The site is kind of a Blogging or NEWS Site, for an Anime Page. Goal was to be able to post from anywhere even without getting onto PC and also to learn a new tech stack.",
        projectTech: ["AstroJS", "Keystatic", "TailwindCSS"],
        projectLiveLink: "https://hokoriotaku.vercel.app/",
        projectGithubLink: "",
        projectFeatured: true,
    },
    {
        projectName: "Pennywise",
        projectDescription:
            "A Minimal Expense Tracker that helps track expenses with a clean UI. The App uses Local Storage to store the Expense entries.",
        projectTech: ["NextJs", "Dexie js", "ShadCn", "Tailwind CSS"],
        projectLiveLink: "https://expensedaily.netlify.app/",
        projectGithubLink: "https://github.com/gaurav-vala/expense-tracker-local",
        projectFeatured: true,
    },
    {
        projectName: "FusionPix",
        projectDescription:
            "This is a small app that uses blend modes to blend different images in different screen sizes",
        projectTech: ["ReactJs", "Tailwind CSS", "React Crop",],
        projectLiveLink: "https://fusionpix.netlify.app/",
        projectGithubLink: "https://github.com/gaurav-vala/FusionPix",
        projectFeatured: false,
    },
];
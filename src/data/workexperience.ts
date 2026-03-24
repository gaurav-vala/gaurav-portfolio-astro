type experiencesType = {
    companyName: string,
    companyDesingation: string,
    comapanyTimeline: string,
    comapanyLocation: string,
    skills: string[],
    comapanyBackground: string[],
    currentCompany: boolean
}

export const experiences: experiencesType[] = [
    {
        companyName: "Brainerhub Solutions",
        companyDesingation: "Web Designer/Developer",
        comapanyTimeline: "July 2023 - March 2026",
        comapanyLocation: "Ahmedabad, Gujarat",
        skills: ["Figma", "HTML/CSS", "JavaScript", "ReactJs", "NextJs", "Motion (Framer)", "TailwindCSS", "ShadCn"],
        comapanyBackground: [
            "Built and maintained scalable full-stack web applications using Next.js and React, delivering high-quality user experiences.",
            "Collaborated closely with design and backend teams to translate requirements into robust, production-ready features.",
            "Improved application performance through code splitting, lazy loading, and caching strategies.",
            "Contributed to shared component libraries and internal tooling to streamline development workflows.",
        ],
        currentCompany: false
    },
    {
        companyName: "WebOccult Technologies",
        companyDesingation: "Jr. Web Designer",
        comapanyTimeline: "August 2022 - July 2023",
        comapanyLocation: "Ahmedabad, Gujarat",
        skills: ["HTML/CSS", "SCSS", "JavaScript", "HubSpot",],
        comapanyBackground: [
            "Created pixel-perfect websites used by hundreds of global users.",
            "Worked directly with clients to understand needs and implement solutions.",
            "Managed team in multiple tight-deadline projects while delivering quality codebases on time.",
            "Worked on projects with changing requirements while exploring feasibility of on-hand tasks.",
        ],
        currentCompany: false
    },
]
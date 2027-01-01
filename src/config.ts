export const SITE = {
  website: "https://gauravvala.vercel.app/", // replace this with your deployed domain
  author: "Gaurav Vala",
  title: "Gaurav Vala | Full Stack Developer",
  description:
    "Full-stack developer building fast, thoughtful web products with Astro, React, Next.js, and TypeScript. Projects, writing, and experience by Gaurav Vala.",
  ogImage: "/og-image.png",
  ogImageWidth: 1200,
  ogImageHeight: 630,
  twitterHandle: "@hokoridev",
};

export const PERSONAL = {
  name: "gaurav",
  role: "Full Stack Developer",
  bio: "I am gaurav, I work on Full stack apps with focus on User Experience. This site is the platform or medium for me to share things I do and love. Here you will find my professional and personal interests, my work, and hobbies. You can poke around and see what I am up to.",
  profilePic: "/pfp.webp", // Place your profile picture in src/assets/
  contactEmail: "gauravvala492@gmail.com",
};

export const HERO = {
  greeting: "Building full-stack products with a focus on craft.",
  openToWork: true, // Set to false if you are not open to work
};

// Map your social links here
export const SOCIALS = [
  {
    icon: "hugeicons:linkedin-01",
    tooltip: "LinkedIn",
    link: "https://linkedin.com/in/gaurav-vala",
  },
  {
    icon: "hugeicons:new-twitter",
    tooltip: "X [Twitter]",
    link: "https://x.com/hokoridev",
  },
  {
    icon: "hugeicons:github",
    tooltip: "Github",
    link: "https://github.com/gaurav-vala",
  },
  {
    icon: "hugeicons:mail-01",
    tooltip: "Mail",
    link: `mailto:${PERSONAL.contactEmail}`,
  },
  {
    icon: "hugeicons:file-01",
    tooltip: "Resume",
    link: "https://drive.google.com/file/d/1G0hR67633RQ-Yzn5YNkkkof5wFVq7Cq2/view?usp=sharing",
  },
];

export const HASHNODE = {
  host: "gauravvala.hashnode.dev", // Replace with your Hashnode host (e.g. your-name.hashnode.dev)
  postCount: 50, // Max posts to fetch
};

export const DEVTO = {
  username: "gaurav444", // Your DEV.to username
};

export const GITHUB = {
  username: "gaurav-vala",
};

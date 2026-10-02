export const SITE = {
  website: "https://gauravvala.vercel.app/", // replace this with your deployed domain
  title: "Gaurav Vala - Portfolio",
  description: "A minimal, responsive portfolio.",
  ogImage: "/og-image.webp",
};

export const PERSONAL = {
  name: "gaurav",
  role: "Full Stack Developer",
  bio: "I am gaurav, I work on Full stack apps with focus on User Experience. This site is the platform or medium for me to share things I do and love. Here you will find my professional and personal interests, my work, and hobbies. You can poke around and see what I am up to.",
  profilePic: "/pfp1.webp", // Place your profile picture in src/assets/
  contactEmail: "gauravvala492@gmail.com",
};

export const HERO = {
  greeting: "Hey! welcome to my corner of the internet",
  openToWork: true, // Set to false if you are not open to work
};

// Map your social links here
export const SOCIALS = [
  {
    icon: "lineicons:linkedin",
    tooltip: "LinkedIn",
    link: "https://linkedin.com/in/gaurav-vala",
  },
  {
    icon: "lineicons:x",
    tooltip: "X [Twitter]",
    link: "https://x.com/hokoridev",
  },
  {
    icon: "lineicons:github",
    tooltip: "Github",
    link: "https://github.com/gaurav-vala",
  },
  {
    icon: "lineicons:envelope",
    tooltip: "Mail",
    link: `mailto:${PERSONAL.contactEmail}`,
  },
  {
    icon: "basil:file-outline",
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

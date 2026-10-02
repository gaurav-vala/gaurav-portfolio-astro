import React from "react";
import NextJs from "@/components/techicons/NextJs";
import ReactIcon from "@/components/techicons/ReactIcon";
import TailwindCss from "@/components/techicons/TailwindCss";
import TypeScript from "@/components/techicons/TypeScript";
import JavaScript from "@/components/techicons/JavaScript";
import Html from "@/components/techicons/Html";
import CSS from "@/components/techicons/CSS";
import GithubIcon from "@/components/techicons/Github";
import Figma from "@/components/techicons/Figma";
import Netlify from "@/components/techicons/Netlify";
import Vercel from "@/components/techicons/Vercel";
import Shadcn from "@/components/techicons/Shadcn";
import NodeJs from "@/components/techicons/NodeJs";
import Motion from "@/components/techicons/Motion";
import NestJs from "@/components/techicons/NestJs";
import Postman from "@/components/techicons/Postman";
import MongoDB from "@/components/techicons/MongoDB";
import ExpressJs from "@/components/techicons/ExpressJs";
import Prisma from "@/components/techicons/Prisma";
import PostgreSQL from "@/components/techicons/PostgreSQL";
import AWS from "@/components/techicons/AWS";
import ThreeJs from "@/components/techicons/ThreeJs";
import Bun from "@/components/techicons/Bun";
import SocketIo from "@/components/techicons/SocketIo";
import Appwrite from "@/components/techicons/Appwrite";
import Sanity from "@/components/techicons/Sanity";
import BootStrap from "@/components/techicons/BootStrap";
import Tanstack from "@/components/techicons/Tanstack";
import Redux from "@/components/techicons/Redux";
import Markdown from "@/components/techicons/Markdown";
import HubSpot from "@/components/techicons/HubSpot";
import CloudFlare from "@/components/techicons/CloudFlare";
import Razorpay from "@/components/techicons/Razorpay";
import Resend from "@/components/techicons/Resend";
import Mongoose from "@/components/techicons/Mongoose";

import IconAstroJs from "@/components/techicons/Astro";


export const TECH_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
    // Frontend
    "NextJs": NextJs,
    "Next.js": NextJs,
    "ReactJs": ReactIcon,
    "React": ReactIcon,
    "React.js": ReactIcon,
    "Tailwind CSS": TailwindCss,
    "TailwindCSS": TailwindCss,
    "TypeScript": TypeScript,
    "JavaScript": JavaScript,
    "JavaScript/jQuery": JavaScript,
    "Html/Css": Html,
    "Html/CSS": Html,
    "HTML/CSS": Html,
    "CSS": CSS,
    "Html": Html,
    "Bootstrap": BootStrap,
    "BootStrap": BootStrap,
    "Three.js": ThreeJs,
    "ThreeJs": ThreeJs,
    "Motion": Motion,
    "Motion (Framer)": Motion,
    "Shadcn": Shadcn,
    "ShadCn": Shadcn,
    "shadcn/ui": Shadcn,
    "AstroJS": IconAstroJs,

    // Backend
    "Node Js": NodeJs,
    "Node.js": NodeJs,
    "NodeJS": NodeJs,
    "NestJs": NestJs,
    "Nest.js": NestJs,
    "Mongoose": Mongoose,
    "Express": ExpressJs,
    "Express.js": ExpressJs,
    "Express JS": ExpressJs,
    "Bun": Bun,
    "Socket.io": SocketIo,
    "SocketIO": SocketIo,

    // Database
    "MongoDB": MongoDB,
    "PostgreSQL": PostgreSQL,
    "Prisma": Prisma,
    "Cloudflare R2": CloudFlare,

    // Cloud & Tools
    "Git/Github": GithubIcon,
    "Git": GithubIcon,
    "Figma": Figma,
    "Netlify": Netlify,
    "Vercel": Vercel,
    "Postman": Postman,
    "AWS": AWS,
    "Appwrite": Appwrite,
    "Sanity": Sanity,
    "SCSS": CSS,
    "Redux/Redux Toolkit": Redux,
    "Tanstack Ecosystem": Tanstack,
    "Tanstack Router": Tanstack,
    "TanStack Router": Tanstack,
    "Tanstack": Tanstack,
    "TanStack": Tanstack,
    "Markdown": Markdown,
    "HubSpot": HubSpot,
    "Razorpay": Razorpay,
    "Resend Mail": Resend,
    "Resend": Resend,
};

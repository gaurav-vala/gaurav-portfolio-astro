import { useState } from "react";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { TECH_ICONS } from "../tech-icons";
import TechIconComponent from "../TechIconComponent";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip"

type experiencesType = {
    companyName: string,
    companyDesingation: string,
    comapanyTimeline: string,
    comapanyLocation: string,
    skills: string[],
    comapanyBackground: string[],
    currentCompany: boolean
}

const ExperienceDetails = () => {
    const [openItem, setOpenItem] = useState<string[]>([""]);
    const experiences: experiencesType[] = [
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
    return (
        <div className="pt-6">
            <Accordion value={openItem} className="space-y-4" onValueChange={setOpenItem}>
                {
                    experiences.map((experience, index) => (
                        <AccordionItem key={index} value={`item-${index}`} className="bg-neutral-900/40 rounded-2xl border-0! hover:bg-neutral-900 transition-colors duration-300 ease-in-out">
                            <AccordionTrigger className="p-4! items-center">
                                <div>
                                    <h3 className="font-inter! font-normal text-base lg:text-lg">{experience.companyName}</h3>
                                    <p className="font-mono font-extralight text-xs lg:text-sm uppercase text-neutral-500">Web Designer/Developer</p>
                                </div>
                                <div className="text-right">
                                    <h3 className="font-inter! font-extralight text-[10px] lg:text-sm uppercase text-neutral-400">{experience.comapanyTimeline}</h3>
                                    <p className="font-mono font-extralight text-[10px] lg:text-sm uppercase text-neutral-400">{experience.comapanyLocation}</p>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="p-1.5">
                                <div className="p-2 bg-neutral-900 rounded-xl">

                                    <ul className="space-y-2 text-xs lg:text-base list-disc pl-6 text-neutral-400">
                                        {experience.comapanyBackground.map((item) => <li>{item}</li>)}
                                    </ul>

                                    <p className="pt-2.5 mb-2!">Tech I worked with</p>
                                    <div className="flex flex-wrap gap-2 items-center space-y-0!">
                                        {
                                            experience.skills.map((skill) => {
                                                const TechIcon = TECH_ICONS[skill];
                                                return (
                                                    <Tooltip>
                                                        <TooltipTrigger className="font-mono tracking-[-1px]! border border-dashed border-neutral-700 size-10 flex items-center justify-center rounded-lg text-neutral-200 shadow-[inset_-2px_-2px_8px_#ffffff17] gap-1.5 text-sm lg:text-base [&>svg]:size-6!">
                                                            <TechIconComponent icon={TechIcon} />
                                                        </TooltipTrigger>
                                                        <TooltipContent>
                                                            <p>{skill}</p>
                                                        </TooltipContent>
                                                    </Tooltip>
                                                );
                                            })
                                        }
                                    </div>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))
                }
            </Accordion>
        </div>
    )
}

export default ExperienceDetails
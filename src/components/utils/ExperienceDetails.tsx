import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { experiences } from "@/data/workexperience";
import { useState } from "react";
import { TECH_ICONS } from "../tech-icons";
import TechIconComponent from "../TechIconComponent";

const ExperienceDetails = () => {
    const [openItem, setOpenItem] = useState<string[]>([]);
    return (
        <div className="pt-6">
            <Accordion value={openItem} className="space-y-4" onValueChange={setOpenItem}>
                {
                    experiences.map((experience, index) => (
                        <AccordionItem key={index} value={`item-${index}`} className="bg-neutral-100/80 dark:bg-neutral-900/40 rounded-2xl border border-neutral-200/80 dark:border-0! hover:bg-neutral-200/60 dark:hover:bg-neutral-900 transition-colors duration-150 ease-out">
                            <AccordionTrigger className="p-4! items-center">
                                <div>
                                    <h3 className="font-inter font-semibold text-base lg:text-lg tracking-tight text-neutral-900 dark:text-neutral-100">{experience.companyName}</h3>
                                    <p className="font-mono text-xs lg:text-sm uppercase text-neutral-600 dark:text-neutral-400 mt-0.5">{experience.companyDesignation}</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-mono text-xs lg:text-sm uppercase text-neutral-600 dark:text-neutral-400">{experience.comapanyTimeline}</p>
                                    <p className="font-mono text-xs uppercase text-neutral-500 mt-0.5">{experience.comapanyLocation}</p>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="p-1.5">
                                <div className="p-3 bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200/70 dark:border-0">

                                    <ul className="space-y-2 text-xs lg:text-base list-disc pl-6 text-neutral-600 dark:text-neutral-400">
                                        {experience.comapanyBackground.map((item, idx) => <li key={idx}>{item}</li>)}
                                    </ul>

                                    <p className="pt-2.5 mb-2! text-neutral-800 dark:text-neutral-200 font-medium">Tech I worked with</p>
                                    <div className="flex flex-wrap gap-2 items-center space-y-0!">
                                        {
                                            experience.skills.map((skill) => {
                                                const TechIcon = TECH_ICONS[skill];
                                                return (
                                                    <Tooltip key={skill}>
                                                        <TooltipTrigger className="font-mono tracking-[-1px]! border border-dashed border-neutral-300 dark:border-neutral-700 size-10 flex items-center justify-center rounded-lg text-neutral-800 dark:text-neutral-200 bg-neutral-50 dark:bg-transparent shadow-[inset_-2px_-2px_8px_#00000008] dark:shadow-[inset_-2px_-2px_8px_#ffffff17] gap-1.5 text-sm lg:text-base [&>svg]:size-6!">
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
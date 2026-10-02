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
    const [openItem, setOpenItem] = useState<string[]>([""]);
    return (
        <div className="pt-6">
            <Accordion value={openItem} className="space-y-4" onValueChange={setOpenItem}>
                {
                    experiences.map((experience, index) => (
                        <AccordionItem key={index} value={`item-${index}`} className="bg-neutral-900/40 rounded-2xl border-0! hover:bg-neutral-900 transition-colors duration-300 ease-in-out">
                            <AccordionTrigger className="p-4! items-center">
                                <div>
                                    <h3 className="font-inter! font-normal text-base lg:text-lg">{experience.companyName}</h3>
                                    <p className="font-mono font-extralight text-xs lg:text-sm uppercase text-neutral-500">{experience.companyDesignation}</p>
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
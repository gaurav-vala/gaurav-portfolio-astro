import { Icon } from "@iconify/react";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip"

const IconTooltip =
    ({ icon, tooltipContent, link }: { icon: string, tooltipContent: string, link: string }) => {
        return (
            <Tooltip>
                <TooltipTrigger >
                    <a href={link} className="block border border-dashed border-neutral-700 p-2 text-neutral-200 rounded-lg hover:bg-neutral-800/65 transition-colors duration-300" >
                        <Icon icon={icon} width="24" height="24" />
                    </a>
                </TooltipTrigger>
                <TooltipContent className="font-mono! uppercase">
                    <p>{tooltipContent}</p>
                </TooltipContent>
            </Tooltip>
        )
    }

export default IconTooltip
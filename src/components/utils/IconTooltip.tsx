import { Icon } from "@iconify/react";
import { buttonVariants } from "../ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";

const IconTooltip = ({
  icon,
  tooltipContent,
  link,
}: {
  icon: string;
  tooltipContent: string;
  link: string;
}) => {
  const isExternal = !link.startsWith("mailto:");
  return (
    <Tooltip>
      <TooltipTrigger>
        <a
          href={link}
          aria-label={tooltipContent}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className={buttonVariants({ size: "icon" })}
        >
          <Icon icon={icon} width="22" height="22" />
        </a>
      </TooltipTrigger>
      <TooltipContent className="font-mono! uppercase">
        <p>{tooltipContent}</p>
      </TooltipContent>
    </Tooltip>
  );
};

export default IconTooltip;

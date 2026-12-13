import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center font-inter tracking-[-1px]! whitespace-nowrap transition-[background-color,border-color,color,transform,box-shadow] duration-200 ease-out outline-none select-none cursor-pointer focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "border border-dashed border-neutral-300 bg-transparent text-neutral-800 shadow-[inset_-2px_-2px_8px_#00000008] hover:bg-neutral-100 hover:border-neutral-400 hover:text-neutral-950 dark:border-neutral-700 dark:text-neutral-200 dark:shadow-[inset_-2px_-2px_8px_#ffffff17] dark:hover:bg-neutral-900 dark:hover:border-neutral-600 dark:hover:text-white",
        secondary:
          "border border-dashed border-neutral-300 bg-neutral-100/80 text-neutral-800 shadow-[inset_-2px_-2px_8px_#00000008] hover:bg-neutral-200/70 hover:border-neutral-400 hover:text-neutral-950 dark:border-neutral-700 dark:bg-neutral-900/70 dark:text-neutral-200 dark:shadow-[inset_-2px_-2px_8px_#ffffff17] dark:hover:bg-neutral-800 dark:hover:border-neutral-500 dark:hover:text-white",
        ghost:
          "border border-dashed border-transparent text-neutral-600 hover:bg-neutral-200/60 hover:border-neutral-300 hover:text-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900/80 dark:hover:border-neutral-700 dark:hover:text-white",
        destructive:
          "border border-dashed border-red-500/40 bg-red-500/10 text-red-600 shadow-[inset_-2px_-2px_8px_#dd3a4018] hover:bg-red-500/15 hover:border-red-500/60 dark:text-red-400 dark:shadow-[inset_-2px_-2px_8px_#dd3a4020] dark:hover:bg-red-500/20",
        link: "text-custom-red underline-offset-4 hover:underline",
      },
      size: {
        default: "px-2.5 py-1.5 lg:px-3 gap-1.5 text-sm lg:text-base rounded-lg",
        xs: "px-2 py-1 gap-1 text-xs rounded-md",
        sm: "px-2.5 py-1 gap-1.5 text-xs lg:text-sm rounded-lg",
        lg: "px-3.5 py-2 gap-2 text-base rounded-xl",
        icon: "size-10 rounded-lg",
        "icon-xs": "size-6 rounded-md",
        "icon-sm": "size-8 rounded-lg",
        "icon-lg": "size-11 rounded-xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }

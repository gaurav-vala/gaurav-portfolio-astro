import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { buttonVariants } from "@/components/ui/button";
import { Icon } from "@iconify/react";

type NavItemsProps = {
  name: string;
  link: string;
};

const MobileMenu = ({ navItems }: { navItems: NavItemsProps[] }) => {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-label="Open navigation menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className={buttonVariants({ size: "icon-sm" })}
      >
        <Icon icon="hugeicons:menu-01" width="25" height="24" />
      </button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <div
                className="fixed inset-0 z-50 flex items-end justify-center px-4 pb-4"
                role="dialog"
                aria-modal="true"
                aria-label="Navigation menu"
              >
                {/* Animated Dimmed Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  onClick={() => setOpen(false)}
                  className="fixed inset-0 bg-black/50 backdrop-blur-xs"
                />

                {/* Animated Floating Card (Pawket-inspired) */}
                <motion.div
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 120, scale: 0.94 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          y: 100,
                          scale: 0.95,
                          transition: { duration: 0.18, ease: [0.23, 1, 0.32, 1] },
                        }
                  }
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.15 }
                      : {
                          type: "spring",
                          damping: 24,
                          stiffness: 280,
                          mass: 0.85,
                        }
                  }
                  drag={shouldReduceMotion ? false : "y"}
                  dragConstraints={{ top: 0, bottom: 0 }}
                  dragElastic={{ top: 0.08, bottom: 0.45 }}
                  onDragEnd={(_, info) => {
                    if (info.offset.y > 80 || info.velocity.y > 300) {
                      setOpen(false);
                    }
                  }}
                  className="relative z-10 w-full max-w-[480px] rounded-[28px] border border-black/10 dark:border-white/10 bg-white dark:bg-neutral-900 px-5 pt-3 pb-5 shadow-2xl touch-none"
                >
                  {/* Subtle Top Grab Handle Pill */}
                  <div className="mx-auto mb-3 h-1 w-9 rounded-full bg-black/10 dark:bg-white/15" />

                  {/* Header Row: Title & Circular Close Button */}
                  <div className="flex items-center justify-between pb-4">
                    <div>
                      <h2 className="font-inter text-lg font-bold tracking-tight text-neutral-900 dark:text-white">
                        Menu
                      </h2>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">Explore pages</p>
                    </div>
                    <button
                      type="button"
                      aria-label="Close navigation menu"
                      onClick={() => setOpen(false)}
                      className="size-8 rounded-full bg-black/6 hover:bg-black/12 dark:bg-white/8 dark:hover:bg-white/15 flex items-center justify-center text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.92] cursor-pointer"
                    >
                      <Icon icon="hugeicons:cancel-01" width="15" height="15" />
                    </button>
                  </div>

                  {/* Navigation Links */}
                  <ul className="flex flex-col gap-2">
                    {navItems.map((navItem) => (
                      <li key={navItem.link} className="w-full">
                        <a
                          href={navItem.link}
                          onClick={() => setOpen(false)}
                          className="group flex items-center justify-between w-full px-4 py-3 rounded-2xl bg-neutral-100/70 dark:bg-neutral-950/60 border border-dashed border-neutral-300 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-700 hover:bg-neutral-200/60 dark:hover:bg-neutral-800/70 text-sm font-medium text-neutral-800 dark:text-neutral-200 transition-[background-color,border-color,transform] duration-150 ease-out active:scale-[0.97]"
                        >
                          <span>{navItem.name}</span>
                          <Icon
                            icon="hugeicons:arrow-right-02"
                            className="size-4 text-neutral-400 dark:text-neutral-500 group-hover:text-neutral-900 dark:group-hover:text-neutral-200 transition-transform duration-150 ease-out group-hover:translate-x-0.5"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
};

export default MobileMenu;

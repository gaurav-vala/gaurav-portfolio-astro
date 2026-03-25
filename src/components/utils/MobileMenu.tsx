import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from "@/components/ui/drawer"
import { Icon } from "@iconify/react"

type NavItemsProps = {
    name: string
    link: string
}

const MobileMenu = ({ navItems }: { navItems: NavItemsProps[] }) => {
    return (
        <Drawer>
            <DrawerTrigger className="rounded-lg p-1 bg-neutral-900">
                <Icon icon="lineicons:menu-meatballs-1" width="25" height="24" />
            </DrawerTrigger>
            <DrawerContent className="bg-neutral-800 border-0!">
                <DrawerHeader>
                    <DrawerTitle className="text-2xl" hidden>Gaurav</DrawerTitle>
                    <DrawerDescription hidden></DrawerDescription>
                </DrawerHeader>

                <ul className="flex flex-col items-center gap-3 pb-8 px-5">
                    {
                        navItems.map((navItem) => (
                            <li className="w-full">
                                {" "}
                                <a
                                    className="block text-center w-full p-2 hover:bg-neutral-800 transition-colors duration-300 rounded-xl bg-neutral-950/40"
                                    href={navItem.link}
                                >
                                    {navItem.name}
                                </a>
                            </li>
                        ))
                    }
                </ul>
            </DrawerContent>
        </Drawer>
    )
}

export default MobileMenu
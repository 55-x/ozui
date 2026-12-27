import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";

export default function NavigationMenuDemo() {
  return <NavigationMenu><NavigationMenuList><NavigationMenuItem><NavigationMenuTrigger>Products</NavigationMenuTrigger><NavigationMenuContent><NavigationMenuLink href="#overview">Overview</NavigationMenuLink><NavigationMenuLink href="#components">Components</NavigationMenuLink></NavigationMenuContent></NavigationMenuItem><NavigationMenuItem><NavigationMenuLink href="#docs" className="inline-flex h-9 items-center px-4">Documentation</NavigationMenuLink></NavigationMenuItem></NavigationMenuList></NavigationMenu>;
}

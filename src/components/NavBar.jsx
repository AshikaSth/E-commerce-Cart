import {
  navigationMenuTriggerStyle,
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuLink,
  NavigationMenuIndicator,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu"; // your Radix exports

import Cart from "@/components/Cart";

export default function NavBar() {
  return (
    <nav className="w-full fixed top-0 left-0 text-black shadow z-50 bg-white/70 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 py-2 grid grid-cols-3 items-center">
        <div className="font-extrabold text-xl ">Ashika</div>

        <NavigationMenu>
          <NavigationMenuList className="flex justify-center space-x-6">
            <NavigationMenuItem className="font-black hover:bg-slate-200 rounded p-1">
              Home
            </NavigationMenuItem>
            <NavigationMenuItem className="font-bold hover:bg-slate-200 rounded p-1">
              Products
            </NavigationMenuItem>
            <NavigationMenuItem className="font-bold hover:bg-slate-200 rounded p-1">
              About
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex justify-end">
          <Cart />
        </div>
      </div>
    </nav>
  );
}

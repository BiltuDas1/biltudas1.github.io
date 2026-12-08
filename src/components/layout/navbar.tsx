import { Menu, X } from "lucide-react";
import type { NavbarItemType } from "../../types/navbaritem";
import NavbarItem from "../ui/homepage/navbaritem";
import { useEffect, useState } from "react";

type NavbarProps = {
  name: string;
  resumeUrl: string;
  items: NavbarItemType[];
  showResume?: boolean;
};

export default function Navbar({
  name,
  items,
  resumeUrl,
  showResume = false,
}: NavbarProps) {
  const [menu, showMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="select-none">
      <div
        className={`py-4 xl:py-6 px-5 xl:px-30 flex flex-row justify-between border-b xl:border-none transition-colors duration-200 ${scrolled || menu ? "border-option-select" : "border-transparent"}`}
      >
        <h1 className="font-quicksand font-bold text-xl xl:text-2xl text-text-primary">
          {name}
        </h1>
        <div className="font-saira font-normal text-lg hidden xl:flex flex-row text-text-secondary gap-8">
          {items.map((item, index) => (
            <NavbarItem
              text={item.text}
              url={item.url}
              disabled={item.disabled}
              key={index}
            />
          ))}
        </div>
        <a
          className={`hidden xl:inline font-saira font-bold text-lg text-white ${!showResume && "hidden"}`}
          rel="noopener"
          href={resumeUrl.length ? resumeUrl : undefined}
          target="_blank"
        >
          Resume
        </a>

        {/* Only on mobile */}
        <div
          className="relative inline xl:hidden select-none cursor-pointer"
          onClick={() => showMenu(!menu)}
        >
          <Menu
            size={24}
            className={`text-text-primary transition-all duration-300 ${
              menu ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
            }`}
          />

          <X
            size={24}
            className={`absolute inset-0 text-text-primary transition-all duration-300 ${
              menu ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"
            }`}
          />
        </div>
      </div>

      {/* Only on Mobile */}
      <div
        className={`${menu ? "animate-slide-down" : "hidden"} absolute bg-background w-full py-4 px-5 flex flex-col gap-4 border-b border-option-select`}
      >
        <ul className="flex flex-col gap-3">
          {items.map((item, index) => (
            <li className="text-lg" key={index}>
              <NavbarItem
                text={item.text}
                url={item.url}
                disabled={item.disabled}
                doubleLine={false}
                onClick={() => showMenu(false)}
              />
            </li>
          ))}
        </ul>
        <hr className="w-full border-b border-option-select" />
        <a
          className="block text-center text-base font-bold font-quicksand bg-primary-blue text-background py-2 rounded-sm"
          rel="noopener"
          href={resumeUrl.length ? resumeUrl : undefined}
          target="_blank"
        >
          Resume
        </a>
      </div>
    </nav>
  );
}

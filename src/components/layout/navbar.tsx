import { Menu } from "lucide-react";
import type { NavbarItemType } from "../../types/navbaritem";
import NavbarItem from "../ui/homepage/navbaritem";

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
  return (
    <nav className="flex flex-row py-4 xl:py-6 justify-between select-none">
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
      <div className="inline xl:hidden select-none">
        <Menu size={24} className="text-text-primary" />
      </div>
    </nav>
  );
}

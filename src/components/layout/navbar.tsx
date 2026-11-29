import type { NavbarItemType } from "../../types/navbaritem";
import NavbarItem from "../ui/homepage/navbaritem";

type NavbarProps = {
  name: string;
  items: NavbarItemType[];
  showResume?: boolean;
};

export default function Navbar({
  name,
  items,
  showResume = false,
}: NavbarProps) {
  return (
    <nav className="flex flex-row py-6 justify-between select-none">
      <h1 className="font-quicksand font-bold text-2xl text-text-primary">
        {name}
      </h1>
      <div className="font-saira font-normal text-lg flex flex-row text-text-secondary gap-8">
        {items.map((item, index) => (
          <NavbarItem
            text={item.text}
            url={item.url}
            disabled={item.disabled}
            key={index}
          />
        ))}
      </div>
      <p
        className={`font-saira font-bold text-lg text-white ${!showResume && "hidden"}`}
      >
        Resume
      </p>
    </nav>
  );
}

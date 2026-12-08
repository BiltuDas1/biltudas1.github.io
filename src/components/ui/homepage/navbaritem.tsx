type NavbarItemProps = {
  text: string;
  url?: string | null;
  disabled?: boolean;
  doubleLine?: boolean;
  onClick?: () => void;
};

export default function NavbarItem({
  text,
  url,
  disabled = false,
  doubleLine = true,
  onClick,
}: NavbarItemProps) {
  return (
    <a
      className={
        disabled
          ? `line-through ${doubleLine ? "decoration-double" : ""} opacity-50 cursor-not-allowed`
          : "cursor-pointer hover:text-primary-orange hover:font-medium"
      }
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      href={!disabled ? url || undefined : undefined}
      rel="noopener"
      onClick={onClick}
    >
      {text}
    </a>
  );
}

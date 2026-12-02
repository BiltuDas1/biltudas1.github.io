import { ArrowUpRight } from "lucide-react";

type ExplorationCardProps = {
  title: string;
  description: string;
  url: string;
};

export default function ExplorationCard({
  title,
  description,
  url,
}: ExplorationCardProps) {
  return (
    <div className="flex flex-col gap-2">
      <a
        className="flex flex-row items-center gap-1 cursor-pointer select-none group"
        href={url}
        target="_blank"
        rel="noopener"
      >
        <h1 className="font-quicksand font-bold text-lg xl:text-2xl text-text-primary group-hover:text-accent-light">
          {title}
        </h1>
        <ArrowUpRight size={20} className="text-text-ternary" />
      </a>
      <p className="font-saira font-normal text-base xl:text-lg text-text-secondary cursor-default line-clamp-4">
        {description}
      </p>
    </div>
  );
}

import { ArrowRight } from "lucide-react";

type ContactCardProps = {
  caption: string;
  previewText: string;
  url: string;
  target?: string;
};

export default function ContactCard({
  caption,
  previewText,
  url,
  target = "_blank",
}: ContactCardProps) {
  return (
    <div className="w-full py-3.5 xl:py-6 px-4 xl:px-8 flex flex-row gap-7 border xl:border-2 border-text-ternary rounded-lg xl:rounded-xl items-center">
      <div className="flex flex-col xl:flex-row w-full">
        <p className="mr-auto text-xs xl:text-base text-text-ternary select-none">
          {caption}
        </p>
        <p className="text-base xl:text-lg text-text-primary">{previewText}</p>
      </div>
      <a
        className="bg-primary-blue w-11 h-9 xl:h-10.5 rounded-lg flex flex-row justify-center items-center select-none hover:bg-primary-blue/90"
        target={target}
        href={url}
        rel="noopener"
      >
        <ArrowRight className="size-4 xl:size-6 text-white" />
      </a>
    </div>
  );
}

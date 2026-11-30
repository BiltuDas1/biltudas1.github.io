import { ArrowRight } from "lucide-react";

type ContactCardProps = {
  caption: string;
  previewText: string;
  url: string;
};

export default function ContactCard({
  caption,
  previewText,
  url,
}: ContactCardProps) {
  return (
    <div className="w-full py-6 px-8 flex flex-row gap-7 border-2 border-text-ternary rounded-xl items-center">
      <p className="mr-auto text-base text-text-ternary select-none">
        {caption}
      </p>
      <p className="text-lg text-text-primary">{previewText}</p>
      <a
        className="bg-primary-blue w-11 h-11 rounded-lg flex flex-row justify-center items-center select-none hover:bg-primary-blue/90"
        target="_blank"
        href={url}
        rel="noopener"
      >
        <ArrowRight size={24} className="text-white" />
      </a>
    </div>
  );
}

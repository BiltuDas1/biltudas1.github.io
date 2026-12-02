import { Dialog } from "@base-ui/react";
import { X } from "lucide-react";
import { useCallback, useRef, useState } from "react";

type ProjectDetailsProps = {
  isOpen: boolean;
  isOpenFunc: (value: boolean) => void;
  name: string;
  domain: string;
  overview: string;
  caseStudiesUrl?: string | null;
  deploymentUrl?: string | null;
  sourceCodeUrl?: string | null;
};

export default function ProjectDetails({
  isOpen,
  isOpenFunc,
  name,
  domain,
  overview,
  caseStudiesUrl = null,
  deploymentUrl = null,
  sourceCodeUrl = null,
}: ProjectDetailsProps) {
  const observerRef = useRef<ResizeObserver | null>(null);
  const [lineClamp, setLineClamp] = useState(3);

  const containerRef = useCallback((element: HTMLDivElement | null) => {
    observerRef.current?.disconnect();
    observerRef.current = null;

    if (!element) return;

    const observer = new ResizeObserver(([entry]) => {
      const height = entry.contentRect.height;
      const clamp = Math.max(3, Math.floor((height - 30) / 28));

      setLineClamp(clamp);
    });

    observer.observe(element);
    observerRef.current = observer;
  }, []);

  return (
    <Dialog.Root open={isOpen} onOpenChange={isOpenFunc}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-primary-blue" />

        <Dialog.Popup className="fixed inset-0 z-50 top-0 left-0 flex flex-col gap-6 py-6 px-5">
          <div className="flex flex-row justify-between items-start font-saira">
            <div className="text-white text-2xl font-bold uppercase underline underline-offset-8 pb-2">
              {name}
            </div>
            <Dialog.Close>
              <X
                size={24}
                className="text-white mt-0.5 hover:text-accent-light hover:cursor-pointer"
              />
            </Dialog.Close>
          </div>
          <div className="flex flex-col gap-1.5">
            <p className="text-primary-orange text-base">Domain</p>
            <p className="text-white text-lg line-clamp-3">{domain}</p>
          </div>
          <div
            ref={containerRef}
            className="flex-1 min-h-0 flex flex-col gap-1.5"
          >
            <p className="text-primary-orange text-base">Overview</p>
            <p
              className="text-white text-lg line-clamp-3"
              style={{ WebkitLineClamp: lineClamp }}
            >
              {overview}
            </p>
          </div>
          <div className="flex flex-row text-white gap-2 text-sm select-none">
            <a
              className={`hover:text-accent-light hover:decoration-accent-light underline underline-offset-2 cursor-pointer ${!caseStudiesUrl && "hidden"}`}
              href={caseStudiesUrl || undefined}
              target="_blank"
              rel="noopener"
            >
              View Case Studies
            </a>
            <a
              className={`hover:text-accent-light hover:decoration-accent-light underline underline-offset-2 cursor-pointer ${!deploymentUrl && "hidden"}`}
              href={deploymentUrl || undefined}
              target="_blank"
              rel="noopener"
            >
              See Deployments
            </a>
            <a
              className={`hover:text-accent-light hover:decoration-accent-light underline underline-offset-2 cursor-pointer ${!sourceCodeUrl && "hidden"}`}
              href={sourceCodeUrl || undefined}
              target="_blank"
              rel="noopener"
            >
              Source Code
            </a>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

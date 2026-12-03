import { ArrowUpRight, ChevronRight } from "lucide-react";
import { useState } from "react";
import ProjectDetails from "../../sections/homepage/projectdetails";

type ProjectCardProps = {
  name: string;
  domain: string;
  overview: string;
  thumbnail: string;
  caseStudiesUrl?: string | null;
  deploymentUrl?: string | null;
  sourceCodeUrl?: string | null;
};

export default function ProjectCard({
  name,
  domain,
  overview,
  thumbnail,
  caseStudiesUrl = null,
  deploymentUrl = null,
  sourceCodeUrl = null,
}: ProjectCardProps) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="relative w-full h-full xl:h-96 hover:cursor-default group">
      <div className="w-full h-full hidden xl:block">
        <img src={thumbnail} className="w-full h-full object-cover" />
      </div>
      <div className="hidden xl:block absolute top-0 left-0 w-full h-full bg-primary-blue px-16 py-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="font-saira w-full h-full flex flex-col gap-2">
          <div className="flex flex-row gap-1 items-start">
            <h1 className="uppercase font-bold text-lg underline text-white underline-offset-8 pb-2">
              {name}
            </h1>
            <ChevronRight
              height={28}
              width={20}
              className="text-white select-none"
            />
          </div>
          <div>
            <h1 className="font-normal text-base text-primary-orange select-none">
              Domain
            </h1>
            <p className="font-normal text-lg text-white line-clamp-2">
              {domain}
            </p>
          </div>
          <div>
            <h1 className="font-normal text-base text-primary-orange select-none">
              Overview
            </h1>
            <p className="font-normal text-lg text-white line-clamp-4">
              {overview}
            </p>
          </div>
          <div className="mt-auto flex flex-row text-white gap-2 text-sm select-none">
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
        </div>
      </div>

      {/* Only on Mobile */}
      <div
        className="w-full h-full flex flex-col xl:hidden cursor-pointer"
        onClick={() => setShowDetails(true)}
      >
        <img src={thumbnail} className="w-full h-52 xl:h-full object-cover" />
        <div className="xl:hidden flex flex-row gap-2 items-center font-quicksand">
          <p className="text-base font-bold hover:text-accent-light hover:cursor-pointer">
            {name}
          </p>
          <ArrowUpRight size={20} className="text-text-ternary" />
        </div>
      </div>
      <ProjectDetails
        isOpen={showDetails}
        isOpenFunc={setShowDetails}
        name={name}
        domain={domain}
        overview={overview}
        caseStudiesUrl={caseStudiesUrl}
        deploymentUrl={deploymentUrl}
        sourceCodeUrl={sourceCodeUrl}
      />
    </div>
  );
}

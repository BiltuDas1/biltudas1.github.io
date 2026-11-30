import type { ProjectCardType } from "../../../types/projectcard";
import ProjectCard from "../../ui/homepage/projectcard";

type SelectedProjectsProps = {
  description: string;
  projects: ProjectCardType[];
  showMore: string;
};

export default function SelectedProjects({
  description,
  projects,
  showMore,
}: SelectedProjectsProps) {
  return (
    <section
      className={`${projects.length == 0 && "hidden"} w-full flex flex-col gap-8`}
    >
      <div className="flex flex-col gap-4">
        <h1 className="font-quicksand font-bold text-4xl text-text-primary">
          Selected projects
        </h1>
        <p className="font-saira font-normal text-base text-text-secondary">
          {description}
        </p>
      </div>
      <div className="grid grid-cols-2 gap-x-8 gap-y-8">
        {projects.map((project, index) => (
          <ProjectCard
            name={project.name}
            thumbnail={project.thumbnail}
            domain={project.domain}
            overview={project.overview}
            caseStudiesUrl={project.caseStudiesUrl}
            deploymentUrl={project.deploymentUrl}
            sourceCodeUrl={project.sourceCodeUrl}
            key={index}
          />
        ))}
      </div>
      <div className="flex flex-row justify-center">
        <a
          className="h-12 w-33 font-quicksand font-bold text-lg border border-secondary-light rounded-sm cursor-pointer hover:border-secondary-light/60 flex flex-row justify-center items-center"
          rel="noopener"
          href={showMore.length ? showMore : undefined}
        >
          Show More
        </a>
      </div>
    </section>
  );
}

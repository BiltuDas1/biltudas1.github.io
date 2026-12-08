import type { ExplorationCardType } from "../../../types/explorationcard";
import ExplorationCard from "../../ui/homepage/explorationcard";

type ExplorationsProps = {
  description: string;
  cards: ExplorationCardType[];
  allExplorations: string;
};

export default function Explorations({
  description,
  cards,
  allExplorations,
}: ExplorationsProps) {
  return (
    <section
      id="explorations"
      className={`${cards.length == 0 && "hidden"} py-8 xl:py-0 w-full flex flex-col gap-4 xl:gap-8`}
    >
      <div className="flex flex-col gap-4">
        <h1 className="font-quicksand font-bold text-3xl xl:text-4xl text-text-primary">
          Explorations
        </h1>
        <p className="font-saira font-normal text-sm xl:text-base text-text-secondary">
          {description}
        </p>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-x-12 gap-y-6 xl:gap-y-14">
        {cards.map((card, index) => (
          <ExplorationCard
            title={card.title}
            description={card.description}
            url={card.reference_url}
            key={index}
          />
        ))}
      </div>
      <div className="flex flex-row justify-center">
        <a
          className={`${allExplorations.length ? "" : "hidden"} px-4 xl:px-5 py-2 xl:py-3 font-quicksand font-bold text-base xl:text-lg border border-secondary-light rounded-sm cursor-pointer hover:border-secondary-light/60 flex flex-row justify-center items-center`}
          rel="noopener"
          href={allExplorations.length ? allExplorations : undefined}
        >
          All explorations
        </a>
      </div>
    </section>
  );
}

import { ChevronDown, ChevronRight, ChevronUp } from "lucide-react";

type ExperienceSummaryMobProps = {
  summaries: string[];
};

function ExperienceSummaryMob({ summaries }: ExperienceSummaryMobProps) {
  return (
    <ul className="font-saira font-normal flex flex-col gap-2">
      {summaries.map((summary, index) => (
        <li className="flex flex-row gap-2" key={index}>
          <ChevronRight
            size={15}
            className="mt-0.5 shrink-0 stroke-primary-blue select-none"
          />
          <span className="text-sm text-text-secondary">{summary}</span>
        </li>
      ))}
    </ul>
  );
}

type ExperienceCardMobProps = {
  role_name: string;
  company_name: string;
  start_date: string;
  end_date?: string | null;
  work_summary?: string | null;
  onClick?: () => void;
  selected?: boolean;
};

export default function ExperienceCardMob({
  role_name,
  company_name,
  start_date,
  onClick,
  end_date = null,
  work_summary = null,
  selected = false,
}: ExperienceCardMobProps) {
  let summaries: string[] = [];
  if (work_summary && work_summary.length > 0) {
    summaries = work_summary
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
  }

  return (
    <div
      className={`px-4 py-3 w-full border ${selected ? "border-primary-blue" : "border-text-secondary"} rounded-lg flex flex-col gap-3`}
      onClick={onClick}
    >
      <div className="flex flex-row justify-between items-center">
        <div className="flex flex-col gap-0.5">
          <p className="font-quicksand text-lg font-bold text-text-primary">
            {role_name}
          </p>
          <div className="font-quicksand text-base font-bold text-primary-blue flex flex-row gap-1">
            <p>@</p>
            <p>{company_name}</p>
          </div>
          <div className="font-saira text-sm font-normal text-text-ternary flex flex-row gap-1">
            <p>{start_date}</p>
            <span>–</span>
            <p>{end_date ?? "Present"}</p>
          </div>
        </div>
        <div className="cursor-pointer">
          {selected ? (
            <ChevronUp size={20} className="text-text-ternary" />
          ) : (
            <ChevronDown size={20} className="text-text-ternary" />
          )}
        </div>
      </div>
      <hr
        className={`${selected ? "block animate-slide-down" : "hidden"} border border-option-select`}
      />
      <div className={selected ? "block animate-slide-down" : "hidden"}>
        <ExperienceSummaryMob summaries={summaries} />
      </div>
    </div>
  );
}

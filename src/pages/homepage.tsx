import type { Route } from "./+types/homepage";
import { getDb } from "../lib/db.server";
import {
  experiences,
  explorations,
  settings,
  projects,
  navbar,
  externalSites,
} from "../db/schema";
import Navbar from "../components/layout/navbar";
import bgImg from "../assets/img/hero-img.webp";
import Hero from "../components/sections/homepage/hero";
import SelectedProjects from "../components/sections/homepage/projects";
import Explorations from "../components/sections/homepage/explorations";
import Experience from "../components/sections/homepage/experience";
import Contact from "../components/sections/homepage/contact";
import type { ExplorationCardType } from "../types/explorationcard";
import type { ExperienceCardType } from "../types/experiencecard";
import { asc, desc } from "drizzle-orm";
import type { ProjectCardType } from "../types/projectcard";
import type { NavbarItemType } from "../types/navbaritem";
import type { ContactCardType } from "../types/contactcard";
import { useEffect, useState } from "react";

export function meta({ loaderData }: Route.MetaArgs) {
  const settings = loaderData.settings;
  const name = settings["first_name"] + " " + settings["last_name"];

  return [
    { title: name },
    {
      name: "description",
      content: `Portfolio of ${name}, a backend developer.`,
    },
    { property: "og:title", content: name },
    {
      property: "og:description",
      content: `Explore ${name}'s projects and experience.`,
    },
    { property: "og:type", content: "website" },
  ];
}

export async function loader() {
  const db = await getDb();

  // Collect Default Configurations
  const settings_resp = await db.select().from(settings);
  const settingsMap = Object.fromEntries(
    settings_resp.map(({ key, value }) => [key, value]),
  );

  // Collect Navbar details
  const navbarMap: NavbarItemType[] = await db
    .select({
      text: navbar.text,
      url: navbar.url,
      disabled: navbar.isDisabled,
    })
    .from(navbar)
    .orderBy(asc(navbar.display_order), desc(navbar.id));

  // Collect Projects
  const projectsMap: ProjectCardType[] = await db
    .select({
      name: projects.name,
      domain: projects.domain,
      overview: projects.overview,
      thumbnail: projects.thumbnail_url,
      caseStudiesUrl: projects.case_studies_url,
      deploymentUrl: projects.deployment_url,
      sourceCodeUrl: projects.source_code_url,
    })
    .from(projects)
    .orderBy(asc(projects.display_order), desc(projects.id));

  // Collect Explorations
  const explorationsMap: ExplorationCardType[] = await db
    .select({
      title: explorations.name,
      description: explorations.description,
      reference_url: explorations.reference_url,
    })
    .from(explorations)
    .orderBy(asc(explorations.display_order), desc(explorations.id));

  // Collect Experiences
  const experiencesMap: ExperienceCardType[] = await db
    .select({
      company_name: experiences.company_name,
      company_abbreviation: experiences.company_abbreviation,
      role_name: experiences.role_name,
      start_date: experiences.start_date,
      end_date: experiences.end_date,
      work_summary: experiences.work_summary,
    })
    .from(experiences)
    .orderBy(asc(experiences.display_order), desc(experiences.id));

  // Collect Contact Informations
  const contactMap: ContactCardType[] = await db
    .select({
      captionText: externalSites.captionText,
      previewText: externalSites.previewText,
      url: externalSites.url,
    })
    .from(externalSites)
    .orderBy(asc(externalSites.display_order), desc(externalSites.id));

  return {
    settings: settingsMap,
    explorations: explorationsMap,
    experiences: experiencesMap,
    projects: projectsMap,
    navbar: navbarMap,
    contact: contactMap,
  };
}

export default function Homepage({ loaderData }: Route.ComponentProps) {
  const year = new Date().getFullYear();
  const settings = loaderData.settings;
  const name = settings["first_name"] + " " + settings["last_name"];
  const hero_heading = settings["hero_heading"];
  const hero_description = settings["hero_description"];
  const projects_description = settings["projects_description"];
  const explorations_description = settings["explorations_description"];
  const exploration_cards = loaderData.explorations;
  const experience_cards = loaderData.experiences;
  const projects_list = loaderData.projects;
  const navbar_records = loaderData.navbar;
  const contact_records = loaderData.contact;
  const phone_number_api = settings["phone_reveal_api"];
  const captcha_sitekey = settings["captcha_site_key"];
  const project_show_more = settings["more_projects_btn"];
  const all_explorations = settings["all_explorations_btn"];
  const hero_btn1_caption = settings["hero_btn1_caption"];
  const hero_btn2_caption = settings["hero_btn2_caption"];
  const hero_btn1_url = settings["hero_btn1_url"];
  const hero_btn2_url = settings["hero_btn2_url"];
  const resume_url = settings["resume_url"];

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="w-full bg-background relative z-0">
      <div className="absolute inset-0 z-1 pointer-events-none hidden xl:flex flex-row justify-end">
        <img src={bgImg} className="w-150 h-screen" />
      </div>

      <header
        className={`sticky xl:relative top-0 z-10 px-5 xl:px-30 bg-background xl:bg-transparent border-b xl:border-none transition-colors duration-200 ${
          scrolled ? "border-option-select" : "border-transparent"
        }`}
      >
        <Navbar
          name={name}
          items={navbar_records}
          resumeUrl={resume_url}
          showResume
        />
      </header>
      <main className="w-full relative z-2 px-5 xl:px-30 flex flex-col gap-0 xl:gap-10">
        <div className="max-w-full h-full xl:mb-30">
          <Hero
            heading={hero_heading}
            description={hero_description}
            btn1_caption={hero_btn1_caption}
            btn2_caption={hero_btn2_caption}
            btn1_url={hero_btn1_url}
            btn2_url={hero_btn2_url}
          />
        </div>
        <SelectedProjects
          description={projects_description}
          projects={projects_list}
          showMore={project_show_more}
        />
        <Explorations
          description={explorations_description}
          cards={exploration_cards}
          allExplorations={all_explorations}
        />
        <Experience cards={experience_cards} />
        <Contact
          phoneNumberAPI={phone_number_api.replace(/\/+$/, "")}
          siteKey={captcha_sitekey}
          list={contact_records}
        />
      </main>
      <footer className="w-full relative z-2 px-5 xl:px-30 select-none">
        <p className="font-saira font-normal text-sm xl:text-base text-text-ternary text-center pb-8 xl:py-6">
          {year} © {name}
        </p>
      </footer>
    </div>
  );
}

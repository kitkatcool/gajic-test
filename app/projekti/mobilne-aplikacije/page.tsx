import { projects } from "../../data/gajicContent";
import ProjectListingPage from "../ProjectListingPage";

export default function MobileProjectsPage() {
  return (
    <ProjectListingPage
      eyebrow="Pogledaj sve projekte mob app"
      title="Mobile app projekti"
      description="Aplikacioni projekti iz Figma dizajna prikazani kao fokusiran portfolio ekran."
      projects={projects.filter((project) => project.category === "app")}
      alternateHref="/projekti/web-sajtovi"
      alternateLabel="Web sajt projekti"
    />
  );
}

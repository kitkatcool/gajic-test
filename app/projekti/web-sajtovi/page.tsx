import { projects } from "../../data/gajicContent";
import ProjectListingPage from "../ProjectListingPage";

export default function WebProjectsPage() {
  return (
    <ProjectListingPage
      eyebrow="Pogledaj sve projekte web sajt"
      title="Web sajt projekti"
      description="Portfolio web projekata sa velikim vizualima, tagovima i jasnim pozivom na detalje projekta."
      projects={projects.filter((project) => project.category === "web")}
      alternateHref="/projekti/mobilne-aplikacije"
      alternateLabel="Mobile app projekti"
    />
  );
}

import { useState } from "react";
import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";

const ProjectsSection = ({ projects }) => {
  const [filter, setFilter] = useState("All");
  const filtered =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="mb-32">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
        <SectionTitle subtitle="Selected works that show my skills">
          Featured Projects
        </SectionTitle>
        <div className="flex bg-zinc-100 dark:bg-zinc-900 p-1 rounded-xl">
          {["All", "Fullstack", "Frontend"].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${filter === cat ? "bg-white dark:bg-zinc-800 shadow-md text-blue-600" : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
};
export default ProjectsSection;

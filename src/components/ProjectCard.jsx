import { Badge, Code2, ExternalLink, Github } from "lucide-react";
const ProjectCard = ({ project }) => (
  <div className="group bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-blue-500/5 transition-all hover:-translate-y-1">
    <div className="h-48 bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center border-b border-zinc-200 dark:border-zinc-800 overflow-hidden relative">
      <Code2
        size={48}
        className="text-zinc-300 group-hover:scale-110 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/5 transition-colors"></div>
    </div>
    <div className="p-6">
      <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">
        {project.title}
      </h3>
      <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-4 line-clamp-2">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tech.map((t) => (
          <Badge key={t}>{t}</Badge>
        ))}
      </div>
      <div className="flex gap-4">
        <a
          href={project.github}
          className="flex items-center gap-2 text-sm font-semibold hover:text-blue-600 transition-colors"
        >
          <Github size={16} /> Code
        </a>
        <a
          href={project.demo}
          className="flex items-center gap-2 text-sm font-semibold hover:text-blue-600 transition-colors"
        >
          <ExternalLink size={16} /> Demo
        </a>
      </div>
    </div>
  </div>
);
export default ProjectCard;

import { ChevronRight } from "lucide-react";
import SectionTitle from "../components/SectionTitle";

const GithubSection = ({ repos, profileUrl }) => (
  <section className="mb-32 bg-zinc-50 dark:bg-zinc-900/30 p-8 md:p-12 rounded-3xl border border-zinc-200 dark:border-zinc-800">
    <SectionTitle subtitle="Open source contributions and experiments">
      GitHub Activity
    </SectionTitle>
    <div className="grid md:grid-cols-3 gap-6">
      {repos.map((repo) => (
        <div
          key={repo.name}
          className="p-6 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 hover:border-blue-500/50 transition-all"
        >
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-bold text-blue-600 truncate">/{repo.name}</h4>
            <div className="flex items-center gap-1 text-xs text-zinc-500 shrink-0">
              <span className="w-2 h-2 rounded-full bg-yellow-400"></span>{" "}
              {repo.stars}
            </div>
          </div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4 line-clamp-2 h-10">
            {repo.description}
          </p>
          <div className="text-xs font-mono text-zinc-400 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-400"></div>
            {repo.language}
          </div>
        </div>
      ))}
    </div>
    <div className="mt-10 text-center">
      <a
        href={profileUrl}
        target="_blank"
        className="group inline-flex items-center gap-2 px-8 py-3 rounded-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-semibold hover:shadow-lg transition-all"
      >
        View all repositories{" "}
        <ChevronRight
          size={18}
          className="group-hover:translate-x-1 transition-transform"
        />
      </a>
    </div>
  </section>
);

export default GithubSection;

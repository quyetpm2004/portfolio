const SkillCard = ({ skillGroup }) => (
  <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50 hover:border-blue-500/30 transition-colors group">
    <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
      {skillGroup.icon}
    </div>
    <h3 className="text-xl font-bold mb-4">{skillGroup.category}</h3>
    <div className="flex flex-wrap gap-2">
      {skillGroup.items.map((skill) => (
        <span
          key={skill}
          className="px-3 py-1 bg-white dark:bg-zinc-800 text-xs font-medium rounded-md border border-zinc-200 dark:border-zinc-700"
        >
          {skill}
        </span>
      ))}
    </div>
  </div>
);

export default SkillCard;

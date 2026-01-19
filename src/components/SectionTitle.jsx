const SectionTitle = ({ children, subtitle }) => (
  <div className="mb-12">
    <h2 className="text-3xl font-bold flex items-center gap-3 mb-2">
      <span className="h-1 w-12 bg-blue-600 rounded-full"></span>
      {children}
    </h2>
    {subtitle && (
      <p className="text-zinc-500 dark:text-zinc-400 ml-15">{subtitle}</p>
    )}
  </div>
);
export default SectionTitle;

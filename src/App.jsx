import { useState, useEffect } from "react";
import PORTFOLIO_DATA from "./data/portfolio";
import Navbar from "./components/Navbar";
import HeroSection from "./sections/Hero";
import AboutSection from "./sections/About";
import SectionTitle from "./components/SectionTitle";
import SkillCard from "./components/SkillCard";
import ProjectsSection from "./sections/Projects";
import GithubSection from "./sections/Github";
import ContactSection from "./sections/Contact";

const App = () => {
  const [isDark, setIsDark] = useState(true);

  // Persistence for dark mode
  useEffect(() => {
    if (isDark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
    console.log("Dark mode:", isDark);
  }, [isDark]);

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-500 font-sans selection:bg-blue-100 dark:selection:bg-blue-900/40">
      {/* Layout Components */}
      <Navbar isDark={isDark} setIsDark={setIsDark} />

      <main className="max-w-6xl mx-auto px-6 pt-32 pb-20">
        {/* Sections */}
        <HeroSection profile={PORTFOLIO_DATA.profile} />

        <AboutSection profile={PORTFOLIO_DATA.profile} />

        <section id="skills" className="mb-32">
          <SectionTitle subtitle="The technologies I work with every day">
            My Toolkit
          </SectionTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PORTFOLIO_DATA.skills.map((group, idx) => (
              <SkillCard key={idx} skillGroup={group} />
            ))}
          </div>
        </section>

        <ProjectsSection projects={PORTFOLIO_DATA.projects} />

        <GithubSection
          repos={PORTFOLIO_DATA.githubRepos}
          profileUrl={PORTFOLIO_DATA.profile.github}
        />

        <ContactSection
          email={PORTFOLIO_DATA.profile.email}
          linkedin={PORTFOLIO_DATA.profile.linkedin}
        />
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-zinc-200 dark:border-zinc-800 text-center text-zinc-500 dark:text-zinc-500">
        <div className="max-w-6xl mx-auto px-4">
          <p className="mb-2 font-medium">
            © 2024 {PORTFOLIO_DATA.profile.name}
          </p>
          <p className="text-sm opacity-70 italic">
            Designed and developed with React & Tailwind
          </p>
        </div>
      </footer>
    </div>
  );
};
export default App;

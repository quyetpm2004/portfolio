import { Github, Linkedin, Mail, User } from "lucide-react";
import SectionTitle from "../components/SectionTitle.jsx";

const AboutSection = ({ profile }) => (
  <section id="about" className="mb-32">
    <SectionTitle subtitle="A bit about who I am and what I do">
      About Me
    </SectionTitle>
    <div className="grid md:grid-cols-2 gap-12 items-center">
      <div className="space-y-6 text-lg text-zinc-600 dark:text-zinc-400">
        <p>{profile.about}</p>
        <p>
          I prioritize clean code, maintainability, and end-user experience in
          everything I build.
        </p>
        <div className="flex gap-4 pt-4">
          {[
            { icon: <Github size={22} />, link: profile.github },
            { icon: <Linkedin size={22} />, link: profile.linkedin },
            { icon: <Mail size={22} />, link: `mailto:${profile.email}` },
          ].map((social, i) => (
            <a
              key={i}
              href={social.link}
              className="p-3 bg-zinc-100 dark:bg-zinc-900 rounded-xl hover:text-blue-600 hover:-translate-y-1 transition-all"
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>
      <div className="relative group max-w-md mx-auto">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
        <div className="relative aspect-square rounded-3xl bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-inner">
          <User size={140} className="text-zinc-300 dark:text-zinc-700" />
        </div>
      </div>
    </div>
  </section>
);
export default AboutSection;

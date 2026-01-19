import { Linkedin, Mail, Send } from "lucide-react";
import SectionTitle from "../components/SectionTitle";

const ContactSection = ({ email, linkedin }) => (
  <section id="contact" className="mb-20">
    <SectionTitle subtitle="Let's build something amazing together">
      Get In Touch
    </SectionTitle>
    <div className="grid md:grid-cols-2 gap-16">
      <div>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-10 leading-relaxed">
          Whether you have a question, a project idea, or just want to say hi,
          my inbox is always open.
        </p>
        <div className="space-y-8">
          {[
            {
              icon: <Mail size={20} />,
              label: "Email",
              val: email,
              link: `mailto:${email}`,
            },
            {
              icon: <Linkedin size={20} />,
              label: "LinkedIn",
              val: "linkedin.com/in/nguyenvana",
              link: linkedin,
            },
          ].map((item, i) => (
            <a
              key={i}
              href={item.link}
              className="flex items-center gap-5 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                {item.icon}
              </div>
              <div>
                <div className="text-xs text-zinc-400 uppercase tracking-widest font-bold mb-0.5">
                  {item.label}
                </div>
                <div className="font-semibold text-lg">{item.val}</div>
              </div>
            </a>
          ))}
        </div>
      </div>

      <form
        className="bg-white dark:bg-zinc-950 p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
          />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
          />
        </div>
        <input
          type="text"
          placeholder="Subject"
          className="w-full px-4 py-3 mb-4 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
        />
        <textarea
          placeholder="Tell me about your project..."
          rows="4"
          className="w-full px-4 py-3 mb-6 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all resize-none"
        ></textarea>
        <button className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/20 active:scale-95 transition-all">
          Send Message <Send size={18} />
        </button>
      </form>
    </div>
  </section>
);

export default ContactSection;

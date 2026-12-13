import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const links = [
    { label: "GitHub", href: "https://github.com/ashraf-walid", icon: Github },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/%D9%90ashrafelgezery",
      icon: Linkedin,
    },
    { label: "Email", href: "mailto:ashrafelgezery2014@gmail.com", icon: Mail },
  ];

  return (
    <footer className="mt-4 mb-6 px-4">
      <div className="max-w-7xl mx-auto bg-surface rounded-3xl px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
        <div>
          <p className="font-bold text-accent">Ashraf Elgezery</p>
          <p className="text-sm text-gray-400">
            Full-Stack Developer — Arabic RTL financial &amp; operational systems
          </p>
        </div>
        <nav aria-label="Footer links" className="flex items-center gap-3">
          {links.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={label}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-[#1b1b1b] text-accent hover:text-white hover:bg-[#2a2a2a] transition focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <Icon size={19} aria-hidden="true" />
            </a>
          ))}
        </nav>
        <p className="text-sm text-gray-500">© {year} Ashraf Elgezery</p>
      </div>
    </footer>
  );
}

import { FileDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "../content/profile";
import { ButtonLink } from "./ui";

const links = [
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["about", "About"],
  ["contact", "Contact"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const id of ["top", ...links.map(([id]) => id)]) {
      const section = document.getElementById(id);
      if (section) seen.observe(section);
    }
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", close);
    return () => {
      seen.disconnect();
      removeEventListener("keydown", close);
    };
  }, []);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-ground">
      <div className="wrap flex min-h-16 flex-wrap items-center gap-x-3">
        <a href="#top" className="mr-auto flex min-h-11 items-center text-lg font-bold">{profile.name}</a>
        <nav
          id="site-nav"
          aria-label="Main"
          className={`${open ? "flex" : "hidden"} order-last w-full flex-col pb-3 md:order-none md:flex md:w-auto md:flex-row md:pb-0`}
        >
          {links.map(([id, text]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              aria-current={active === id ? "location" : undefined}
              className={`flex min-h-11 items-center rounded-md text-base transition-colors hover:text-ink md:px-3 ${active === id ? "text-accent" : "text-soft"}`}
            >
              {text}
            </a>
          ))}
        </nav>
        <ButtonLink href={profile.resume} download small>
          <FileDown size={17} aria-hidden="true" /> Resume
        </ButtonLink>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid size-11 place-items-center rounded-lg bg-raised md:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}

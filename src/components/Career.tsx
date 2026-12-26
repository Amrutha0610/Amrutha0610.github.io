import { ArrowUpRight } from "lucide-react";
import { experience } from "../content/experience";
import { about, certifications, education } from "../content/profile";
import { skills } from "../content/skills";
import { Section, Tech, TechList } from "./ui";

export function Experience() {
  return (
    <Section id="experience" title="Experience" tone="bg-deep">
      <ol className="mt-10 grid gap-14">
        {experience.map((role) => (
          <li key={role.company} className="grid gap-x-12 gap-y-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)]">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <h3 className="text-2xl font-bold">{role.company}</h3>
              <p className="mt-1 text-accent">{role.title}</p>
              <p className="mt-2 text-base text-soft">{role.dates}<br />{role.place}</p>
            </div>
            <div className="relative border-l-2 border-line pl-6 before:absolute before:top-1.5 before:-left-[7px] before:size-3 before:rounded-full before:bg-accent sm:pl-9">
              <p className="text-xl leading-snug font-semibold">{role.summary}</p>
              <dl className="mt-5 grid gap-4">
                {role.points.map((p) => (
                  <div key={p.topic} className="grid gap-x-6 sm:grid-cols-[9.5rem_minmax(0,1fr)]">
                    <dt className="font-semibold text-teal">{p.topic}</dt>
                    <dd className="text-soft">{p.text}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6"><TechList items={role.tools} /></div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" title="Technical skills" intro="Grouped by the kind of work, with where I used them.">
      <dl className="mt-8">
        {skills.map((s) => (
          <div key={s.group} className="grid gap-x-10 gap-y-3 border-t border-line py-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,2.4fr)]">
            <dt>
              <span className="text-lg font-semibold">{s.group}</span>
              <span className="block text-[15px] text-soft">{s.where}</span>
            </dt>
            <dd className="flex flex-wrap content-center gap-2">
              {s.items.map((name) => (
                <span key={name} className="rounded-md bg-panel px-3 py-1.5"><Tech name={name} /></span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

export function About() {
  return (
    <Section id="about" title="About me" tone="bg-panel">
      <div className="mt-8 grid gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="grid max-w-[64ch] content-start gap-5">
          {about.map((text) => <p key={text}>{text}</p>)}
        </div>
        <div className="grid content-start gap-10">
          <div>
            <h3 className="text-xl font-bold">Education</h3>
            <ul className="mt-4 grid gap-4">
              {education.map((e) => (
                <li key={e.degree}><span className="font-semibold">{e.degree}</span><span className="block text-soft">{e.school}</span></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold">Certifications and awards</h3>
            <ul className="mt-4 grid gap-4">
              {certifications.map((c) => (
                <li key={c.name}>
                  <span className="font-semibold">{c.name}</span>
                  {c.url && (
                    <a href={c.url} className="flex min-h-9 w-fit items-center gap-1 text-accent hover:underline">
                      {c.link} <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

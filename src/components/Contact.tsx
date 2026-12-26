import { Check, Copy, FileDown, Mail } from "lucide-react";
import { useState } from "react";
import { profile } from "../content/profile";
import { ButtonLink, GitHubIcon, LinkedInIcon, Section } from "./ui";

export function Contact() {
  const [note, setNote] = useState("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setNote("Email address copied");
    } catch {
      setNote("Copying was blocked. Please select the address instead.");
    }
    setTimeout(() => setNote(""), 4000);
  };

  return (
    <Section id="contact" title="Get in touch" intro="I’m interested in data engineering roles, and in work that combines it with analytics, cloud platforms or AI. Email is the best way to reach me.">
      <p className="mt-8 text-[22px] font-bold break-words sm:text-[40px]">
        <a href={`mailto:${profile.email}`} className="text-accent hover:underline">{profile.email}</a>
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <ButtonLink href={`mailto:${profile.email}?subject=Data%20Engineer%20role`} look="solid"><Mail size={18} aria-hidden="true" /> Send an email</ButtonLink>
        <button type="button" onClick={copy} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-raised px-5 font-semibold transition-colors hover:bg-line">
          {note === "Email address copied" ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />} Copy address
        </button>
        <ButtonLink href={profile.linkedin}><LinkedInIcon size={18} /> LinkedIn</ButtonLink>
        <ButtonLink href={profile.github}><GitHubIcon size={18} /> GitHub</ButtonLink>
        <ButtonLink href={profile.resume} download><FileDown size={18} aria-hidden="true" /> Resume</ButtonLink>
      </div>
      <p role="status" className="mt-3 min-h-7 text-base text-teal">{note}</p>
    </Section>
  );
}

export function Footer() {
  const link = "flex min-h-11 items-center text-soft hover:text-ink";
  return (
    <footer className="border-t border-line bg-deep">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-6 text-base">
        <p><span className="font-semibold">{profile.name}</span>, {profile.title}</p>
        <div className="flex flex-wrap gap-x-6">
          <a className={link} href={profile.github}>GitHub</a>
          <a className={link} href={profile.linkedin}>LinkedIn</a>
          <a className={link} href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
      </div>
    </footer>
  );
}

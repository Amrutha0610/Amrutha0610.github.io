import type { ReactNode } from "react";
import {
  siApacheairflow, siApachekafka, siApachespark, siDatabricks, siDocker, siGit, siGithub, siGithubactions, siGrafana,
  siMysql, siNumpy, siPandas, siPostgresql, siPytest, siPython, siScikitlearn, siSnowflake, siTerraform,
} from "simple-icons";

const icons: Record<string, { path: string }> = {
  Python: siPython, PySpark: siApachespark, "Apache Spark": siApachespark, "Spark Structured Streaming": siApachespark,
  "Structured Streaming": siApachespark, "Spark SQL": siApachespark, Kafka: siApachekafka, Airflow: siApacheairflow,
  Databricks: siDatabricks, "Azure Databricks": siDatabricks, Snowflake: siSnowflake, PostgreSQL: siPostgresql,
  MySQL: siMysql, Pandas: siPandas, NumPy: siNumpy, "Scikit-learn": siScikitlearn, Docker: siDocker,
  Terraform: siTerraform, Grafana: siGrafana, "GitHub Actions": siGithubactions, Git: siGit, pytest: siPytest,
};

function Glyph({ path, size = 16 }: { path: string; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" className="shrink-0">
      <path d={path} />
    </svg>
  );
}

export const GitHubIcon = ({ size = 20 }: { size?: number }) => <Glyph path={siGithub.path} size={size} />;

export const LinkedInIcon = ({ size = 20 }: { size?: number }) => (
  <Glyph
    size={size}
    path="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1-.02-5zM3 10h4v11H3zM9.5 10h3.8v1.6c.6-1 1.9-1.9 3.8-1.9 3.9 0 4.4 2.5 4.4 5.7V21h-4v-5c0-1.4-.1-2.9-1.9-2.9-1.8 0-2.1 1.4-2.1 2.8V21h-4z"
  />
);

/** A technology name, with its icon where one is available. */
export function Tech({ name }: { name: string }) {
  const icon = icons[name];
  return (
    <span className="flex items-center gap-2 text-[15px] text-ink">
      {icon ? (
        <span className="text-teal"><Glyph path={icon.path} /></span>
      ) : (
        <span className="mx-[5px] size-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />
      )}
      {name}
    </span>
  );
}

export function TechList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2">
      {items.map((name) => (
        <li key={name}><Tech name={name} /></li>
      ))}
    </ul>
  );
}

const looks = {
  solid: "bg-accent text-deep hover:bg-[#ffb797]",
  quiet: "bg-raised text-ink hover:bg-line",
};

export function ButtonLink(props: {
  href: string; children: ReactNode; look?: keyof typeof looks; download?: boolean; small?: boolean;
}) {
  const { href, children, look = "quiet", download, small } = props;
  return (
    <a
      href={href}
      download={download}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg font-semibold transition-colors ${small ? "px-4 text-[15px]" : "px-[18px]"} ${looks[look]}`}
    >
      {children}
    </a>
  );
}

export function Section({ id, title, intro, children, tone = "" }: {
  id: string; title: string; intro?: string; children: ReactNode; tone?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`py-16 sm:py-24 ${tone}`}>
      <div className="wrap">
        <h2 id={`${id}-title`} className="text-[32px] font-bold sm:text-[42px]">{title}</h2>
        {intro && <p className="mt-4 max-w-[62ch] text-soft">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

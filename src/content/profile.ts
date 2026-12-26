declare const __RESUME_VERSION__: string; // set in vite.config.ts

export const profile = {
  name: "Amrutha Damera",
  title: "Data Engineer",
  location: "Austin, Texas",
  email: "amruthanaidu279@gmail.com",
  githubUser: "Amrutha0610",
  github: "https://github.com/Amrutha0610",
  linkedin: "https://www.linkedin.com/in/amrutha-damera/",
  resume: `./Amrutha_Damera_Resume.pdf?v=${__RESUME_VERSION__}`,
  intro:
    "I build batch and real-time pipelines that turn raw banking and healthcare data into tables people can rely on. My work covers ETL and ELT, cloud data platforms, analytics, and AI tools that speed up data work.",
};

/** Figures from the resume. Each one names where it comes from. */
export const highlights = [
  { value: "~2M", label: "records moved daily through credit risk data flows", where: "Fifth Third Bank" },
  { value: "40+", label: "curated datasets in Snowflake and Databricks", where: "Fifth Third Bank" },
  { value: "20+", label: "risk and reporting stakeholders with self-service data", where: "Fifth Third Bank" },
  { value: "5 years", label: "in data engineering and analytics", where: "Banking, healthcare and IT" },
];

export const about = [
  "I started out as a data analyst in Hyderabad, writing SQL and building Power BI reports. A lot of that job was cleaning up data before anyone could use it, and over time my work moved upstream, into the pipelines that produce it.",
  "Since then I have built claims and eligibility pipelines on AWS at Experian Health, where the data is protected by HIPAA, and credit risk pipelines at Fifth Third Bank. I also completed a master’s degree in computer science at Texas State University.",
  "One problem at the bank shows how I work. A credit risk report stopped matching. I traced it back through three layers to a source that had quietly changed its schema, fixed the transformation, reloaded the affected data, and then added checks so the pipeline would catch the same thing itself next time.",
  "The areas I want to keep going deeper in are cloud platforms, distributed processing, and putting AI to practical use in data work, with a person checking what it produces.",
];

export const education = [
  { degree: "Master of Science in Computer Science", school: "Texas State University, San Marcos, Texas" },
  {
    degree: "Bachelor of Technology in Computer Science and Engineering",
    school: "Sree Rama Engineering College, India",
  },
];

export const certifications: { name: string; url?: string; link?: string }[] = [
  {
    name: "Microsoft Certified: Azure Fundamentals",
    url: "https://www.credly.com/badges/0af4a9b7-3cb6-4097-86fd-c21684587419",
    link: "Verify on Credly",
  },
  {
    name: "Google Data Analytics Capstone: Complete a Case Study",
    url: "https://coursera.org/share/aedf5bb2213bba2be948ff53e3ed1ef9",
    link: "View on Coursera",
  },
  {
    name: "PCAP: Programming Essentials in Python (course), Cisco Networking Academy",
    url: "./certificates/programming-essentials-in-python.pdf",
    link: "View certificate",
  },
  {
    name: "Second prize, Mega Online Coding Contest, Covenant Skilling Academy, May 2022",
    url: "./certificates/coding-contest-second-prize.jpg",
    link: "View certificate",
  },
];

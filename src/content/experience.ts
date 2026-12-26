export interface Role {
  company: string;
  title: string;
  place: string;
  dates: string;
  summary: string;
  points: { topic: string; text: string }[];
  tools: string[];
}

export const experience: Role[] = [
  {
    company: "Fifth Third Bank",
    title: "AI Data Engineer",
    place: "Evansville, IN",
    dates: "Oct 2025 to present",
    summary: "Credit risk and loan data, in near real time and in daily batches.",
    points: [
      { topic: "Streaming", text: "Built PySpark Structured Streaming pipelines on Databricks that take loan and transaction events from Kafka into Delta Lake, with checkpoints and repeatable merges." },
      { topic: "Automation", text: "Replaced manual reconciliation with monitored Airflow workflows that move about 2M records a day across MySQL, PostgreSQL and Snowflake." },
      { topic: "Data quality", text: "Traced a credit risk discrepancy to a silent schema change, backfilled the affected partitions, and added schema checks and quality gates to stop it recurring." },
      { topic: "Analytics", text: "Maintain 40+ curated datasets and the dimensional models behind Power BI dashboards, used by 20+ risk and reporting stakeholders." },
      { topic: "AI", text: "Use Azure OpenAI and MCP-based agents for data exploration and faster development, reviewing all generated output before production." },
    ],
    tools: ["PySpark", "Kafka", "Databricks", "Delta Lake", "Airflow", "Snowflake", "PostgreSQL", "MySQL", "Azure OpenAI", "Power BI"],
  },
  {
    company: "Experian Health",
    title: "Data Analytics Engineer",
    place: "Austin, TX",
    dates: "Aug 2024 to Oct 2025",
    summary: "Claims, billing and eligibility data under HIPAA.",
    points: [
      { topic: "Pipelines", text: "Built AWS Glue pipelines that combine claims, billing, eligibility, payment and provider data from multiple source systems." },
      { topic: "Streaming", text: "Brought claims and eligibility events into S3 and Redshift in near real time with Kinesis Data Streams and Firehose." },
      { topic: "Data quality", text: "Automated checks for duplicate claims, missing patient attributes and inconsistent provider identifiers, and applied controls that protect patient health information." },
      { topic: "Analytics and AI", text: "Supplied data for Power BI dashboards and Scikit-learn models on denial patterns, and used NLP and generative AI to extract and summarize information." },
    ],
    tools: ["Python", "SQL", "AWS Glue", "Kinesis", "S3", "Redshift", "Scikit-learn", "Power BI"],
  },
  {
    company: "VMK IT Solutions",
    title: "Data Analyst",
    place: "Hyderabad, India",
    dates: "Jun 2021 to Dec 2023",
    summary: "Reporting databases and business dashboards.",
    points: [
      { topic: "ETL", text: "Supported SSIS packages that load data from multiple sources into central reporting databases, and wrote the SQL and stored procedures behind them." },
      { topic: "Automation", text: "Automated data cleaning in Python and Pandas, covering missing values, duplicates and inconsistent formats." },
      { topic: "Reporting", text: "Designed 10+ Power BI dashboards and reports with DAX measures on curated SQL Server datasets." },
    ],
    tools: ["SQL Server", "SSIS", "Python", "Pandas", "Power BI", "Excel"],
  },
];

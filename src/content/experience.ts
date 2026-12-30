/** Everything here comes from the resume. Where there is no measured figure, the outcome is described in words. */
export interface Role {
  company: string;
  title: string;
  place: string;
  dates: string;
  summary: string;
  problem: string;
  outcomes: string[];
  engineering: string[];
  analysis: string[];
  stories: { title: string; problem: string; work: string; outcome: string }[];
  tools: string[];
}

export const experience: Role[] = [
  {
    company: "Fifth Third Bank",
    title: "AI Data Engineer",
    place: "Evansville, IN",
    dates: "Oct 2025 to present",
    summary: "Credit risk and loan data, in near real time and in daily batches.",
    problem: "Risk and reporting teams need loan and transaction data that is current and correct. It sat in several systems and was reconciled by hand.",
    outcomes: [
      "About 2M records processed daily by automated workflows, replacing manual reconciliation.",
      "40+ curated datasets maintained in Snowflake and Databricks.",
      "Self-service access to credit data for 20+ risk and reporting stakeholders.",
    ],
    engineering: [
      "Built Bronze, Silver and Gold layers on Databricks with PySpark and Delta Lake, turning raw loan and transaction data into validated tables.",
      "Developed Structured Streaming pipelines that take Kafka events into Delta Lake, alongside the daily batch loads.",
      "Added schema validation, data quality gates and Airflow alerts to the credit risk pipelines.",
      "Release changes through Git pull requests and CI/CD, with permissions and lineage in Unity Catalog.",
    ],
    analysis: [
      "Designed dimensional models behind Power BI dashboards for transaction volumes, customer segments, account performance and financial KPIs.",
      "Investigated a credit risk reporting discrepancy across three data layers and found the root cause.",
      "Gave risk and reporting teams curated data they can query themselves, which reduced their reliance on ad hoc requests.",
      "Use Azure OpenAI and MCP-based agents for data exploration, reviewing all output before production.",
    ],
    stories: [
      {
        title: "Finding why a credit risk report stopped matching",
        problem: "A credit risk report had a discrepancy, and its cause was not visible.",
        work: "Traced the numbers through the source, staging and final layers to a schema change that a source system had made without notice. Corrected the PySpark transformation and reloaded the affected partitions.",
        outcome: "The corrected output was validated against earlier runs. New schema checks and quality gates now catch this kind of change before it reaches business users.",
      },
      {
        title: "Replacing manual reconciliation",
        problem: "Loan and customer data in MySQL, PostgreSQL and Snowflake had to be reconciled by hand.",
        work: "Automated the movement between the three systems with Python and Airflow, on a schedule, with monitoring and alerts.",
        outcome: "Monitored workflows process about 2M records a day in place of manual reconciliation.",
      },
      {
        title: "Near real-time credit risk data",
        problem: "Daily batch loads alone could not show loan and transaction activity as it happened.",
        work: "Built PySpark Structured Streaming pipelines from Kafka to Delta Lake, with checkpoints and merges that are safe to repeat after a failure.",
        outcome: "Credit risk data is available in near real time, next to the scheduled daily loads.",
      },
    ],
    tools: ["Python", "SQL", "PySpark", "Kafka", "Databricks", "Delta Lake", "Unity Catalog", "Airflow", "Snowflake", "PostgreSQL", "MySQL", "Azure OpenAI", "Power BI", "Git"],
  },
  {
    company: "Experian Health",
    title: "Data Analytics Engineer",
    place: "Austin, TX",
    dates: "Aug 2024 to Oct 2025",
    summary: "Claims, billing and eligibility data under HIPAA.",
    problem: "Claims, billing, eligibility, payment and provider data came from separate systems, and reporting needed it in one consistent place, handled under HIPAA.",
    outcomes: [
      "Claims, billing, eligibility, payment and provider data combined for reporting.",
      "Claims status reporting that reflects current activity, in near real time.",
    ],
    engineering: [
      "Developed end-to-end ETL and ELT pipelines with Python, SQL and AWS Glue across multiple source systems.",
      "Brought claims and eligibility events into S3 and Redshift through Kinesis Data Streams and Firehose.",
      "Applied data protection controls for patient health information, supporting HIPAA requirements.",
      "Optimized SQL transformations, data mappings and Glue workflows to reduce processing bottlenecks.",
    ],
    analysis: [
      "Supplied reporting-ready data for Power BI dashboards on claims status, denial patterns, payer performance and revenue cycle KPIs.",
      "Profiled claims data to find missing patient attributes, duplicate claims and inconsistent provider identifiers.",
      "Prepared datasets for Scikit-learn models that track claims and denial patterns.",
      "Used NLP and generative AI to extract information and draft analytical summaries.",
    ],
    stories: [
      {
        title: "Keeping claims status current",
        problem: "Reports built only on scheduled batch jobs lag behind what is happening to a claim.",
        work: "Added event workflows with Kinesis Data Streams and Firehose that load claims and eligibility data into S3 and Redshift, next to the AWS Glue batch jobs.",
        outcome: "Claims status reporting reflected current activity.",
      },
      {
        title: "Catching bad claims data early",
        problem: "Duplicate claims, missing patient attributes and mismatched provider identifiers make claims reports unreliable.",
        work: "Automated profiling and validation, including comparisons between each source and its target tables.",
        outcome: "Reporting became more consistent and reliable, because problems were found before the data was used.",
      },
    ],
    tools: ["Python", "SQL", "AWS Glue", "Kinesis", "Amazon S3", "Redshift", "Pandas", "NumPy", "Scikit-learn", "Power BI"],
  },
  {
    company: "VMK IT Solutions",
    title: "Data Analyst",
    place: "Hyderabad, India",
    dates: "Jun 2021 to Dec 2023",
    summary: "Reporting databases and business dashboards.",
    problem: "Business reports depended on data from many sources, with duplicates, gaps and inconsistent formats.",
    outcomes: [
      "10+ Power BI dashboards and reports built on curated SQL Server datasets.",
      "Data cleaning automated in Python, improving the accuracy of reporting data.",
    ],
    engineering: [
      "Supported SSIS packages that extract, transform and load data from multiple sources into central reporting databases.",
      "Automated data cleaning with Python, Pandas and NumPy, covering missing values, duplicates and formats.",
      "Wrote stored procedures that transform and aggregate relational data for reporting.",
    ],
    analysis: [
      "Designed and developed 10+ Power BI dashboards and reports, with DAX measures and KPIs.",
      "Wrote complex SQL with joins, CTEs, subqueries and window functions to answer reporting questions.",
      "Performed data profiling, reconciliation, exception analysis and duplicate detection.",
    ],
    stories: [
      {
        title: "Dashboards built on data people can trust",
        problem: "Inconsistent and duplicate source data made reporting less accurate.",
        work: "Reconciled and cleaned the source data, curated it in SQL Server, then built Power BI reports on it with DAX measures and KPI visuals.",
        outcome: "10+ dashboards and reports on curated datasets, with improved accuracy.",
      },
    ],
    tools: ["SQL Server", "T-SQL", "SSIS", "Python", "Pandas", "NumPy", "Power BI", "DAX", "Excel"],
  },
];
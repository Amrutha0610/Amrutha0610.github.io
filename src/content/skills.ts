/** Skills come from the resume or a public project. `where` tells a recruiter where they were used. */
export const skills: { group: string; items: string[]; where: string }[] = [
  { group: "Data engineering", items: ["Python", "SQL", "PySpark", "Airflow", "Kafka", "Structured Streaming", "ETL / ELT", "Data pipelines", "Data warehousing", "Dimensional modeling", "Data quality", "SSIS", "dbt"], where: "All three roles. dbt in a personal project" },
  { group: "Data analytics", items: ["Advanced SQL", "Exploratory data analysis", "Data visualization", "Power BI", "DAX", "Tableau", "Reporting", "Business intelligence", "Statistical analysis", "Pandas", "NumPy", "Excel"], where: "All three roles. Statistical analysis in a personal project" },
  { group: "Cloud and data platforms", items: ["AWS", "Azure", "Snowflake", "Databricks", "Delta Lake", "AWS Glue", "Amazon S3", "Kinesis", "Azure Data Factory"], where: "Fifth Third Bank and Experian Health. Data Factory in a personal project" },
  { group: "Databases", items: ["MySQL", "PostgreSQL", "Snowflake", "Redshift", "SQL Server"], where: "All three roles" },
  { group: "AI and machine learning", items: ["Generative AI", "AI-assisted SQL", "MCP-based AI agents", "Azure OpenAI", "RAG", "Machine learning fundamentals", "Scikit-learn", "NLP"], where: "Fifth Third Bank and Experian Health" },
  { group: "Engineering tools", items: ["Git", "CI/CD", "GitHub Actions", "Docker", "Terraform", "pytest", "Grafana"], where: "Git and CI/CD at work, the rest in the public projects" },
];

/** Skills come from the resume or a public project. `where` tells a recruiter where they were used. */
export const skills: { group: string; items: string[]; where: string }[] = [
  { group: "Programming", items: ["Python", "SQL", "PySpark", "T-SQL", "Pandas", "NumPy"], where: "Python and SQL in every role, PySpark at Fifth Third Bank" },
  { group: "Data engineering", items: ["Airflow", "ETL / ELT", "Batch and streaming", "Change data capture", "Dimensional modeling", "Data quality gates"], where: "Fifth Third Bank, Experian Health, and the projects" },
  { group: "Big data and streaming", items: ["Apache Spark", "Structured Streaming", "Databricks", "Delta Lake", "Kafka", "Kinesis"], where: "Fifth Third Bank, Experian Health, and the projects" },
  { group: "Cloud", items: ["AWS Glue", "Amazon S3", "Redshift", "Azure Databricks", "Azure OpenAI"], where: "Experian Health (AWS) and Fifth Third Bank (Azure)" },
  { group: "Databases and warehousing", items: ["Snowflake", "PostgreSQL", "MySQL", "SQL Server", "Redshift"], where: "All three roles" },
  { group: "Analytics and BI", items: ["Power BI", "DAX", "Tableau"], where: "10+ dashboards and reports at VMK, and reporting data since" },
  { group: "AI and machine learning", items: ["Azure OpenAI", "MCP-based agents", "RAG", "LLM integration", "Scikit-learn", "NLP"], where: "Fifth Third Bank and Experian Health" },
  { group: "Engineering tools", items: ["Git", "GitHub Actions", "Docker", "Terraform", "pytest", "Grafana"], where: "The public projects" },
];

/**
 * Featured projects. To add one, copy an entry, fill it in from the repository's README and give it
 * at least one category. A category's filter appears as soon as a project uses it.
 */
export const categories = ["Data engineering", "Data analytics"] as const;
export type Category = (typeof categories)[number];

export interface Stage {
  title: string;
  detail: string;
  /** A branch off the main path, such as quarantine. */
  side?: { title: string; detail: string };
}

export interface Project {
  /** The repository name. Also the project's link, such as #aws-serverless-data-lake. */
  id: string;
  name: string;
  short: string;
  /** What the project runs on. Synthetic data unless stated. */
  data?: string;
  categories: Category[];
  /** What data the project uses, how much of it, and whether it is real or synthetic. */
  dataset: string;
  summary: string;
  problem: string;
  result: { value: string; label: string };
  tech: string[];
  highlights: string[];
  stages: Stage[];
  details: { title: string; text: string }[];
  code: { file: string; caption: string; text: string };
  evidence:
    | { kind: "image"; src: string; width: number; height: number; alt: string; caption: string }
    | { kind: "terminal"; title: string; text: string; caption: string };
  scope: string;
  repo: string;
  demo?: string;
}

const github = "https://github.com/Amrutha0610";

export const projects: Project[] = [
  {
    id: "real-time-financial-data-pipeline",
    name: "Real-time financial data pipeline",
    short: "Payments stream",
    categories: ["Data engineering"],
    dataset: "Synthetic card payments: 6,039 in 30 simulated minutes, with planted duplicates, late events, bad messages and fraud patterns.",
    summary: "Card payments flow through Kafka and Spark into PostgreSQL, where each one is stored once and suspicious activity is flagged.",
    problem: "Payment events arrive twice, late or malformed, and any part of the system can stop. Counting a payment twice or losing one is not acceptable.",
    result: { value: "12,078 of 12,078", label: "payments stored exactly once in a drill that killed the stream and stopped the database for 20 seconds" },
    tech: ["Kafka", "Spark Structured Streaming", "PostgreSQL", "Grafana", "Docker", "Python"],
    highlights: [
      "Two layers of duplicate protection: event IDs in Spark and a primary key in PostgreSQL",
      "Event-time windows that still count payments up to 10 minutes late",
      "Alerts for large amounts, rapid bursts and cards used in three or more countries",
    ],
    stages: [
      { title: "Payment generator", detail: "Synthetic, with planted faults" },
      { title: "Apache Kafka", detail: "3 partitions, keyed by account" },
      { title: "Spark Structured Streaming", detail: "Validate, deduplicate, window", side: { title: "Dead-letter topic", detail: "21 rejected" } },
      { title: "PostgreSQL", detail: "6,039 payments, each stored once", side: { title: "Fraud alerts", detail: "9 of 9 planted" } },
      { title: "Grafana and SQL reports", detail: "Delay, rejects, alerts" },
    ],
    details: [
      { title: "Exactly-once results", text: "Spark can repeat a batch after a crash. Each batch is staged first, then merged in one database transaction using keys, so a repeat changes nothing." },
      { title: "Wrong clocks", text: "One event dated 2099 would push the watermark forward and make every normal payment look late. Events from the future are rejected before they reach it." },
      { title: "Bursts across a boundary", text: "Fixed one-minute windows miss a burst that spans two of them. Alert windows start every 15 seconds instead." },
      { title: "How it is tested", text: "Integration tests use real Kafka, Spark and PostgreSQL, and compare every result with a second implementation in plain Python." },
    ],
    code: {
      file: "src/txstream/sink.py",
      caption: "Stage the batch, then merge it and record it in one transaction",
      text: `def attempt() -> None:
    for table, frame in staged.items():
        self._stage(frame, table)
    with psycopg.connect(**self.settings.postgres_args) as connection:
        for statement in merges:
            connection.execute(statement)
        connection.execute(RECORD_BATCH, (query, batch_id, batch_rows))

retry(attempt, self.settings.sink_max_wait_seconds)`,
    },
    evidence: {
      kind: "image",
      src: "./payments-dashboard.webp",
      width: 1202,
      height: 890,
      alt: "Grafana dashboard with payments stored, fraud incidents, rejected messages by reason, and amount per minute by category",
      caption: "The project’s Grafana dashboard, showing synthetic payments.",
    },
    scope: "Runs on one computer with Docker and synthetic data. It shows correctness and recovery, not production throughput. The fraud rules are simple examples, not a trained model.",
    repo: `${github}/real-time-financial-data-pipeline`,
  },
  {
    id: "enterprise-azure-databricks-lakehouse",
    name: "Azure Databricks lakehouse",
    short: "Lakehouse",
    categories: ["Data engineering"],
    dataset: "Synthetic daily change files for customers, products, orders and order items, in JSON and CSV, with planted defects.",
    summary: "A Bronze, Silver and Gold lakehouse that loads a retailer’s daily changes and produces revenue tables that must reconcile.",
    problem: "Source systems resend events, deliver them late and change columns without notice. Analysts still need daily revenue they can trust.",
    result: { value: "To the cent", label: "daily revenue must match a separate calculation from the raw files, or the tests fail" },
    tech: ["PySpark", "Delta Lake", "Databricks", "Azure Data Factory", "Spark SQL", "GitHub Actions"],
    highlights: [
      "Incremental loads with Delta change data feed and a saved position per consumer",
      "Full customer history (SCD Type 2), rebuilt correctly when a change arrives late",
      "Schema contracts, quarantine with reasons, and a gate that stops a broken feed",
    ],
    stages: [
      { title: "Landing zone", detail: "Daily JSON and CSV changes" },
      { title: "Bronze", detail: "Raw, append-only, with lineage", side: { title: "Rejected files", detail: "Broken contract" } },
      { title: "Silver", detail: "Deduplicated, SCD1 and SCD2", side: { title: "Quarantine", detail: "Bad rows, reasons" } },
      { title: "Gold", detail: "Sales, products, customer value" },
      { title: "Reconciliation", detail: "Gold must add up to Silver" },
    ],
    details: [
      { title: "Order comes from the source", text: "The source’s own sequence number decides which change wins. Arrival time never does, so repeated and late events are harmless." },
      { title: "Deletes that stay deleted", text: "Deleted rows are kept as markers. Without them, an older update arriving late would bring the record back." },
      { title: "Only affected dates are refreshed", text: "Gold recomputes just the dates and customers that changed. A test checks that the result equals a full rebuild." },
      { title: "How it is tested", text: "41 tests: 17 unit tests and 24 that run Spark, including crash recovery and shuffled arrival order." },
    ],
    code: {
      file: "src/lakehouse/silver.py",
      caption: "Rebuild a customer’s history so a late change lands in the right place",
      text: `known = delta_io.read(spark, target).drop(*validity)
history = known.join(events.select(key).distinct(), key, "left_semi")
unseen = events.join(
    history.select(key, "change_seq"), [key, "change_seq"], "left_anti"
)
rebuilt = with_validity(
    history.unionByName(unseen, allowMissingColumns=True), key
)`,
    },
    evidence: {
      kind: "terminal",
      title: "lakehouse query sql/analytics.sql",
      text: `Customer value by segment
segment         customers  net_revenue  repeat
consumer               70    338944.74      54
enterprise             61    289375.27      51
small_business         56    278786.25      48
UNKNOWN                 2      2679.51       1

Customers with the longest change history
customer  versions  countries
C00031           3  DE > IN > DE
C00036           3  GB > GB > deleted
C00005           2  AU > DE`,
      caption: "From a recorded run on synthetic data, shortened. UNKNOWN holds customers deleted after ordering.",
    },
    scope: "Built and tested locally on small synthetic data. The Azure Data Factory and Databricks definitions are included and checked, but have not been deployed.",
    repo: `${github}/enterprise-azure-databricks-lakehouse`,
  },
  {
    id: "aws-serverless-data-lake",
    name: "AWS serverless data lake",
    short: "Data lake",
    categories: ["Data engineering"],
    dataset: "Synthetic parcel files: 1,994 shipments and 6,923 tracking scans over five days, with late, repeated and corrected rows.",
    summary: "Daily files from parcel depots become on-time delivery reports, using S3, Glue, Athena and Redshift defined in Terraform.",
    problem: "Scans arrive days late, files are sent twice, and a correction can move a row to another date after it has been published.",
    result: { value: "6 of 6 checks", label: "matched an independent calculation, comparing table contents and not only row counts" },
    tech: ["AWS Glue", "Amazon S3", "Athena", "Redshift Serverless", "Step Functions", "Terraform", "PySpark"],
    highlights: [
      "New files are published by switching a partition, so no query reads half-written data",
      "Late and corrected rows rebuild only the dates they affect",
      "Runs stop before publishing if more than 10% of rows are rejected",
    ],
    stages: [
      { title: "S3 raw", detail: "Daily CSV and JSON files" },
      { title: "Glue: process", detail: "Validate and deduplicate", side: { title: "Quarantine", detail: "55 rows, reasons" } },
      { title: "Glue: curate", detail: "Facts and daily totals" },
      { title: "Glue Data Catalog", detail: "Switches partitions to new files" },
      { title: "Athena and Redshift", detail: "1,994 deliveries reported" },
    ],
    details: [
      { title: "Safe publishing without table transactions", text: "Each run writes to its own folder. A partition becomes visible only when its catalog entry points there, and old files are kept for seven days." },
      { title: "Corrections that move dates", text: "The affected dates are written down before anything is published. A rerun after a crash still cleans up the date a row moved away from." },
      { title: "Cost control", text: "Redshift and the daily schedule are off by default, and jobs and queries have limits." },
      { title: "How it is tested", text: "The tests crash the pipeline at every publishing step, then check that a rerun gives the right result." },
    ],
    code: {
      file: "src/parcel_lake/catalog.py",
      caption: "Point each rebuilt partition at this run’s files",
      text: `for day in sorted(written):
    entry = {
        "Values": [day.isoformat()],
        "StorageDescriptor": self._storage(
            table, f"{folder}/{table.partition}={day}/"
        ),
    }
    names = {"DatabaseName": self.database, "TableName": table.name}
    if day in current:
        self.glue.update_partition(
            **names, PartitionValueList=entry["Values"], PartitionInput=entry
        )
    else:
        self.glue.create_partition(**names, PartitionInput=entry)`,
    },
    evidence: {
      kind: "terminal",
      title: "python local/simulate.py verify",
      text: `check                expected  actual  result
processed shipments      1994    1994  ok
processed scans          6923    6923  ok
rejected rows              55      55  ok
delivery facts           1994    1994  ok
daily depot totals         93      93  ok
warehouse facts          1994    1994  ok`,
      caption: "From a recorded run on synthetic data.",
    },
    scope: "Tested against simulated AWS services on a few thousand synthetic rows. It has not been deployed to a live AWS account.",
    repo: `${github}/aws-serverless-data-lake`,
  },
  {
    id: "hospital-cost-quality",
    name: "Hospital cost and quality",
    short: "Hospital costs",
    data: "public Medicare data",
    categories: ["Data analytics"],
    dataset: "Real public Medicare data for 2024: 145,879 rows of payments, plus hospital information and readmission results.",
    summary: "Public Medicare data flows through Python, PostgreSQL and dbt into a Power BI report that compares what hospitals are paid with how often their patients return.",
    problem: "Hospitals treat different mixes of patients, so raw averages mislead. A fair comparison has to match each hospital with peers for the same diagnosis groups.",
    result: { value: "0.002 correlation", label: "between Medicare payments and readmission results across 2,788 hospitals: higher payments did not go with better results" },
    tech: ["Python", "PostgreSQL", "dbt", "SQL", "Power BI", "DAX", "GitHub Actions"],
    highlights: [
      "145,879 rows of 2024 payments covering $90.9 billion, with totals that match before and after modeling",
      "A cost index that compares each hospital with others in its state for the same mix of diagnosis groups",
      "A four-page Power BI report with drill-through to a single hospital",
    ],
    stages: [
      { title: "Medicare data", detail: "One API and two CSV files" },
      { title: "Python", detail: "Loads each year in one transaction" },
      { title: "PostgreSQL raw", detail: "Everything kept as text" },
      { title: "dbt star schema", detail: "Three dimensions, two fact tables", side: { title: "Data tests", detail: "24 checks per build" } },
      { title: "Power BI", detail: "Four pages, seven measures" },
    ],
    details: [
      { title: "Comparing like with like", text: "Each hospital is measured against others in its state for the same diagnosis groups. It is left out of its own average, and groups with fewer than three peers are skipped." },
      { title: "Missing is not zero", text: "Medicare hides small numbers behind text such as “Too Few to Report”. These stay missing, because counting them as zero would make small hospitals look better than they are." },
      { title: "A flag that is not oversold", text: "240 hospitals combine high payments with worse readmissions, but chance alone would give about 251. The report says so, instead of presenting them as a list of bad hospitals." },
      { title: "How it is tested", text: "A made-up dataset with a known answer runs through the whole pipeline on every push. It must give the right cost index and flag exactly one hospital." },
    ],
    code: {
      file: "dbt/models/marts/mart_hospital_year.sql",
      caption: "Compare each hospital with its peers, leaving it out of their average",
      text: `with_peers as (
    select
        *,
        count(*) over peers - 1 as peer_hospitals,
        sum(total_payment) over peers - total_payment as peer_payment,
        sum(discharges) over peers - discharges as peer_discharges
    from costs
    window peers as (partition by state, drg_code, year)
),`,
    },
    evidence: {
      kind: "image",
      src: "./hospital-cost-vs-quality.png",
      width: 949,
      height: 534,
      alt: "Power BI scatter chart of 1,803 hospitals by cost index and excess readmission ratio. The dots form a flat cloud with no slope.",
      caption: "The Power BI report, on real Medicare data. If higher payments went with better results, the dots would slope down to the right.",
    },
    scope: "Runs on one computer, and two of the three source files are downloaded by hand. Payments include adjustments for local wages, teaching and low-income patients, so a high index is a reason to look closer, not proof of waste. The results show association, not cause.",
    repo: `${github}/hospital-cost-quality`,
  },
];

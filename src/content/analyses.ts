/** SQL analyses that run on the tables my pipelines produce. All figures come from the recorded runs in each README. */
export interface Analysis {
  id: string;
  question: string;
  finding: string;
  detail: string;
  dataset: string;
  result: { value: string; label: string };
  techniques: string[];
  sql: string;
  url: string;
}

const github = "https://github.com/Amrutha0610";

export const analyses: Analysis[] = [
  {
    id: "customer-value",
    question: "Which retail customers come back?",
    finding: "Consumers bring in the most revenue, but repeat the least",
    detail: "The consumer segment earned 37% of net revenue. 77% of its customers ordered again, compared with 84% of enterprise and 86% of small business customers.",
    dataset: "Synthetic retail orders, 189 customers over four days",
    result: { value: "77% against 86%", label: "repeat customers in the consumer segment, compared with small business" },
    techniques: ["aggregation", "conditional counts"],
    sql: `SELECT segment,
       COUNT(*)                                    AS customers,
       SUM(net_revenue)                            AS net_revenue,
       ROUND(SUM(net_revenue) / SUM(orders), 2)    AS avg_order_value,
       SUM(CASE WHEN orders > 1 THEN 1 ELSE 0 END) AS repeat_customers
FROM gold_customer_value
GROUP BY segment
ORDER BY net_revenue DESC;`,
    url: `${github}/enterprise-azure-databricks-lakehouse/blob/main/sql/analytics.sql`,
  },
  {
    id: "depot-performance",
    question: "Which parcel depots need attention?",
    finding: "On-time rates look alike, but failed attempts do not",
    detail: "On-time delivery differs by only 1.3 points between depots. Failed delivery attempts show the gap: Central has almost twice as many per 100 shipments as Southport.",
    dataset: "Synthetic parcel data, 1,204 shipments over three days",
    result: { value: "12.4 against 6.9", label: "failed attempts per 100 shipments at the Central and Southport depots" },
    techniques: ["joins", "safe division", "partition filtering"],
    sql: `SELECT d.name AS depot, d.region,
       sum(p.shipments) AS shipments,
       sum(p.delivered) AS delivered,
       CAST(100.0 * sum(p.delivered_on_time)
            / nullif(sum(p.delivered), 0) AS decimal(4, 1)) AS on_time_pct,
       sum(p.failed_attempts) AS failed_attempts
FROM depot_daily p
JOIN dim_depot d ON d.depot_id = p.destination_depot
WHERE p.ship_date BETWEEN DATE '2025-03-03' AND DATE '2025-03-05'
GROUP BY d.name, d.region
ORDER BY on_time_pct, depot;`,
    url: `${github}/aws-serverless-data-lake/blob/main/sql/athena/depot_performance.sql`,
  },
];

/** Private coursework repositories, so there is no link and no result to quote. */
export const coursework = [
  {
    name: "Crowd density estimation",
    text: "Estimates how many people are in a photo by predicting a density map. Trains the published CSRNet model on the ShanghaiTech dataset and tunes the learning rate with Optuna.",
    tech: "Python, PyTorch, Optuna",
  },
  {
    name: "Fake news detection",
    text: "Reproduces SheepDog, a KDD 2024 model that judges articles by content instead of writing style, and adds text cleaning that neutralizes clickbait phrasing before training.",
    tech: "Python, PyTorch, Transformers",
  },
];

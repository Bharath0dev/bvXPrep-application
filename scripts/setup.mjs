// Creates the table and (optionally) inserts sample jobs: node --env-file=.env.local scripts/setup.mjs [--seed]
import { readFileSync } from "node:fs";
import pg from "pg";

const client = new pg.Client({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL?.includes("sslmode=require") ? { rejectUnauthorized: false } : undefined,
});
await client.connect();
await client.query(readFileSync(new URL("../lib/schema.sql", import.meta.url), "utf8"));
console.log("Schema ready");

if (process.argv.includes("--seed")) {
  const d = (n) => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);
  const jobs = [
    ["Junior Assistant Recruitment 2026", "TSPSC", "state", "Telangana", "State PSC", "Degree in any discipline", "1,200", "₹32,000–₹90,000", "18–44 years", "₹200", d(20), "Telangana State Public Service Commission invites online applications for Junior Assistant posts across departments.", ["Online application only", "Written exam followed by document verification", "Age relaxation as per government rules"], "Visit the official website\nRegister and log in\nFill the form and pay the fee\nSubmit and save the receipt", "https://tspsc.gov.in"],
    ["Constable (Civil) Recruitment", "TG Police Recruitment Board", "state", "Telangana", "Police", "Intermediate (10+2)", "15,644", "₹21,000–₹56,000", "18–22 years", "₹400", d(5), "Telangana Police is recruiting civil constables. Physical and written tests apply.", ["Physical measurement test", "Written exam"], "Open the official site\nComplete registration\nUpload documents\nPay fee and submit", "https://tgprb.in"],
    ["SSC CGL 2026 Notification", "Staff Selection Commission", "all-india", null, "SSC", "Bachelor's degree", "14,582", "₹25,500–₹1,42,400", "18–32 years", "₹100", d(30), "SSC Combined Graduate Level exam for Group B and C posts in central government ministries.", ["Tier 1 and Tier 2 computer-based exams", "Apply once through One Time Registration"], "Register on ssc.gov.in\nSelect CGL 2026\nFill details and pay fee", "https://ssc.gov.in"],
    ["IBPS Clerk Recruitment", "IBPS", "all-india", null, "Banking", "Any graduate", "6,128", "₹24,050–₹64,480", "20–28 years", "₹850", d(12), "IBPS invites graduates for clerical posts in public sector banks across India.", ["Prelims and Mains", "Local language test required"], "Register on ibps.in\nUpload photo and signature\nPay fee", "https://ibps.in"],
    ["RRB NTPC Graduate Posts", "Railway Recruitment Boards", "all-india", null, "Railways", "Bachelor's degree", "8,850", "₹29,200–₹35,400", "18–33 years", "₹500", d(-3), "Railway Recruitment Boards notification for graduate-level NTPC posts. Applications have closed.", ["CBT 1, CBT 2 and skill test"], "Apply through the regional RRB website", "https://indianrailways.gov.in"],
  ];
  for (const j of jobs) {
    const slug = j[0].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    await client.query(
      `INSERT INTO jobs (slug,title,organization,scope,state,category,qualification,vacancies,salary,age_limit,fee,last_date,summary,key_points,how_to_apply,official_link)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16) ON CONFLICT (slug) DO NOTHING`,
      [slug, ...j],
    );
  }
  const extras = [
    ["admit-card", "TSPSC Junior Assistant Admit Card 2026", "TSPSC", "state", "Telangana", "State PSC", d(10), "Hall tickets for the Junior Assistant written exam are available to download.", "https://tspsc.gov.in"],
    ["admit-card", "SSC CGL Tier 1 Admit Card", "Staff Selection Commission", "all-india", null, "SSC", d(15), "Download your region-wise admit card before the Tier 1 exam.", "https://ssc.gov.in"],
    ["result", "IBPS Clerk Prelims Result", "IBPS", "all-india", null, "Banking", d(-2), "Prelims result is out. Check your score and mains eligibility.", "https://ibps.in"],
    ["result", "TG Police Constable Preliminary Result", "TG Police Recruitment Board", "state", "Telangana", "Police", d(-5), "Preliminary written exam result for Constable (Civil).", "https://tgprb.in"],
    ["answer-key", "RRB NTPC CBT 1 Answer Key", "Railway Recruitment Boards", "all-india", null, "Railways", d(-1), "Provisional answer key released. Objections can be raised for a limited period.", "https://indianrailways.gov.in"],
    ["answer-key", "TSPSC Group 2 Preliminary Key", "TSPSC", "state", "Telangana", "State PSC", d(-4), "Preliminary key and objection window for Group 2.", "https://tspsc.gov.in"],
  ];
  for (const [pt, title, org, scope, state, cat, date, summary, link] of extras) {
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    await client.query(
      `INSERT INTO jobs (slug,post_type,title,organization,scope,state,category,last_date,summary,official_link)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) ON CONFLICT (slug) DO NOTHING`,
      [slug, pt, title, org, scope, state, cat, date, summary, link],
    );
  }
  // Sample values for the richer job fields (only fills sample rows that have none yet).
  const rich = [
    ["junior-assistant-recruitment-2026", "Revenue", "regular", ["Graduate"], "TSPSC/2026/04", {
      vacancy_breakdown: [{ label: "General", value: "620" }, { label: "SC", value: "190" }, { label: "ST", value: "110" }, { label: "BC", value: "280" }],
      fee_breakdown: [{ label: "General", value: "₹200" }, { label: "SC/ST/PH", value: "Nil" }],
      extra_dates: [{ label: "Fee payment last date", value: new Date(d(22)).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) }],
      selection: ["Written exam", "Document verification"],
    }],
    ["constable-civil-recruitment", "Police", "regular", ["12th"], "TGPRB/2026/01", {
      selection: ["Physical measurement test", "Written exam"],
    }],
    ["ssc-cgl-2026-notification", "Central ministries", "regular", ["Graduate"], "SSC/CGL/2026", {
      vacancy_breakdown: [{ label: "Group B", value: "5,200" }, { label: "Group C", value: "9,382" }],
      selection: ["Tier 1 computer-based exam", "Tier 2 computer-based exam"],
    }],
  ];
  for (const [slug, dept, et, edu, no, details] of rich) {
    await client.query(
      `UPDATE jobs SET department=$2, employment_type=$3, education_levels=$4, notification_no=$5,
         details=$6, last_verified_at=CURRENT_DATE WHERE slug=$1 AND department IS NULL`,
      [slug, dept, et, edu, no, JSON.stringify(details)],
    );
  }
  // Group the sample posts into recruitments (only links posts that are not linked yet).
  const groups = [
    ["TSPSC Junior Assistant 2026", "TSPSC", ["junior-assistant-recruitment-2026", "tspsc-junior-assistant-admit-card-2026"]],
    ["TG Police Constable 2026", "TG Police Recruitment Board", ["constable-civil-recruitment", "tg-police-constable-preliminary-result"]],
    ["SSC CGL 2026", "Staff Selection Commission", ["ssc-cgl-2026-notification", "ssc-cgl-tier-1-admit-card"]],
    ["IBPS Clerk 2026", "IBPS", ["ibps-clerk-recruitment", "ibps-clerk-prelims-result"]],
    ["RRB NTPC 2026", "Railway Recruitment Boards", ["rrb-ntpc-graduate-posts", "rrb-ntpc-cbt-1-answer-key"]],
  ];
  for (const [name, org, slugs] of groups) {
    const rslug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    await client.query("INSERT INTO recruitments (slug,name,organization) VALUES ($1,$2,$3) ON CONFLICT (slug) DO NOTHING", [rslug, name, org]);
    await client.query(
      "UPDATE jobs SET recruitment_id = (SELECT id FROM recruitments WHERE slug = $1) WHERE slug = ANY($2) AND recruitment_id IS NULL",
      [rslug, slugs],
    );
  }
  console.log("Seeded sample jobs");
}
await client.end();

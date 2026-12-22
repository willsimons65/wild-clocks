import fs from "node:fs";
import path from "node:path";
import https from "node:https";

const CONFIGS = [
  {
    label: "Cabilla",
    placeMatch: "cabilla",
    sheetUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSagwLT2bTQPD0djOzNmw6FBZurQuE8-7WqL0fm4QLPUowX9TIZVAcuUpHVcwE3kIjkpcFgbXZRE3IZ/pub?gid=0&single=true&output=csv",
    output: "src/data/cabilla/aggregates/cabilla-rainfall-daily.json",
  },
  {
    label: "Appleton Woods",
    placeMatch: "appleton woods",
    sheetUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSnTrtD4kMVWWH8lTnDCYOrfM7ORsYYjxce8oE3QU_3fAiZ6NkVqorUa_ANqDP9dbOwSi2YBVXCosYP/pub?output=csv",
    output: "src/data/appleton-woods/aggregates/appleton-rainfall-daily.json",
  },
  {
    label: "Little Knepp",
    placeMatch: "little knepp",
    sheetUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSmWrUW53NZXXPO-67eWAxOAqLBXWhVWb3ftNZipsVymsl7iapTucavMLurhwQgGwhXmu4quk2Av0mm/pub?output=csv",
    output: "src/data/little-knepp/aggregates/little-knepp-rainfall-daily.json",
  },
];

const MONTHS = [
  "january", "february", "march", "april", "may", "june",
  "july", "august", "september", "october", "november", "december",
];

function fetchCSV(url, redirects = 0) {
  return new Promise((resolve, reject) => {
    https
      .get(url, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          if (redirects > 5) {
            reject(new Error("Too many redirects"));
            return;
          }

          const nextUrl = new URL(res.headers.location, url).toString();
          resolve(fetchCSV(nextUrl, redirects + 1));
          return;
        }

        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => resolve(data));
      })
      .on("error", reject);
  });
}

function parseDate(row) {
  const year = Number(row.Year);

  let month = null;
  if (row.Month) {
    const monthName = String(row.Month).trim().toLowerCase();
    const idx = MONTHS.indexOf(monthName);
    if (idx >= 0) month = idx + 1;
    else if (!Number.isNaN(Number(row.Month))) month = Number(row.Month);
  }

  const rawDate = String(row.Date || "").trim();

  // Full ISO date: 2026-06-30
  if (/^\d{4}-\d{2}-\d{2}$/.test(rawDate)) {
    const [y, m, d] = rawDate.split("-").map(Number);
    return { year: y, month: m, day: d };
  }

  // Day of month only: 30
  const day = Number(rawDate);

  if (Number.isNaN(year) || Number.isNaN(day) || !month) {
    return null;
  }

  return { year, month, day };
}

function parseCSV(text) {
  const lines = text.trim().split(/\r?\n/);

  const headers = lines[0]
    .split(",")
    .map((h) => h.replace(/^\uFEFF/, "").replace(/^"|"$/g, "").trim());

  return lines.slice(1).map((line) => {
    const cells = line.split(",");
    const row = {};

    headers.forEach((header, index) => {
      row[header] = cells[index]?.replace(/^"|"$/g, "").trim();
    });

    return row;
  });
}

function round1(value) {
  return Math.round(value * 10) / 10;
}

async function buildPlace(config) {
  const csv = await fetchCSV(config.sheetUrl);
  // Temporary debug

  const rows = parseCSV(csv);

  if (!rows.length || !rows[0]?.Place) {
  throw new Error(`${config.label}: CSV did not contain valid rainfall rows`);
}

console.log(`${config.label}: ${rows.length} rows read`);
console.log(rows[0]);

  const output = {
    source: "Google Sheets",
    generatedAt: new Date().toISOString(),
    units: { rainfall: "mm" },
    years: {},
  };

  for (const row of rows) {
    const place = String(row.Place || "").trim().toLowerCase();

    if (!place.includes(config.placeMatch)) continue;

    const parsedDate = parseDate(row);

    const rawRainfall =
      row["Rainfall [mm]"] ?? row["Precipitation mm"];

    if (rawRainfall == null || String(rawRainfall).trim() === "") {
      continue;
    }

    const rainfall = Number(rawRainfall);

    if (!parsedDate || !Number.isFinite(rainfall) || rainfall < 0) {
      continue;
    }

    const { year, month, day } = parsedDate;

    const date = new Date(year, month - 1, day, 12);

    if (!output.years[year]) output.years[year] = {};
    if (!output.years[year][month]) output.years[year][month] = {};

    output.years[year][month][day] = {
      date: date.toISOString().slice(0, 10),
      rainfall: round1(rainfall),
    };
  }

  fs.mkdirSync(path.dirname(config.output), { recursive: true });
  fs.writeFileSync(config.output, JSON.stringify(output, null, 2));
}

async function build() {
  for (const config of CONFIGS) {
    await buildPlace(config);
  }
}

build().catch((err) => {
  console.error("Failed to build rainfall daily JSON");
  console.error(err);
  process.exit(1);
});
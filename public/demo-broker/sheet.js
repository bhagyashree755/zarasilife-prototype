/**
 * Optional Google Sheet loader.
 * Used only when BROKER.sheetCsvUrl is a non-empty URL.
 * Any failure — network, CORS, a bad header, no data rows — falls back
 * to the LISTINGS array in listings.js.
 */

export function parseCsv(text) {
  const src = String(text ?? "")
    .replace(/^\uFEFF/, "")
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n");
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < src.length; i += 1) {
    const char = src[i];
    if (inQuotes) {
      if (char === '"') {
        if (src[i + 1] === '"') {
          cell += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        cell += char;
      }
      continue;
    }
    if (char === '"') {
      inQuotes = true;
      continue;
    }
    if (char === ",") {
      row.push(cell);
      cell = "";
      continue;
    }
    if (char === "\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
      continue;
    }
    cell += char;
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }

  const filled = rows.filter((cells) => cells.some((value) => String(value).trim() !== ""));
  if (filled.length === 0) return [];

  const headers = filled[0].map((header) => header.trim());
  return filled.slice(1).map((cells) => {
    const record = {};
    headers.forEach((header, index) => {
      if (!header) return;
      record[header] = String(cells[index] ?? "").trim();
    });
    return record;
  });
}

export function parseMoney(value) {
  const raw = String(value ?? "").trim();
  if (!raw || /request/i.test(raw)) return null;
  const cleaned = raw.replace(/₹/g, "").replace(/,/g, "").trim();
  const crore = cleaned.match(/^([\d.]+)\s*(cr|crore|crores)$/i);
  if (crore) return Math.round(Number(crore[1]) * 10000000);
  const lakh = cleaned.match(/^([\d.]+)\s*(l|lac|lakh|lakhs)$/i);
  if (lakh) return Math.round(Number(lakh[1]) * 100000);
  const plain = cleaned.replace(/\/month$/i, "").trim();
  if (!/^\d+(\.\d+)?$/.test(plain)) return null;
  return Math.round(Number(plain));
}

function pick(row, name) {
  const target = name.toLowerCase();
  for (const key of Object.keys(row)) {
    if (key.trim().toLowerCase() === target) return String(row[key] ?? "").trim();
  }
  return "";
}

function flag(value) {
  return /^(1|true|yes|y)$/i.test(String(value ?? "").trim());
}

function parseBhk(value) {
  const source = String(value ?? "").trim().toLowerCase();
  if (!source) return null;
  const match = source.match(/\d+/);
  if (!match) return null;
  const n = Number(match[0]);
  if (!Number.isInteger(n) || n < 1 || n > 20) return null;
  return n;
}

function parseOptionalInt(value) {
  const source = String(value ?? "").trim();
  if (!source) return null;
  if (!/^\d+$/.test(source)) return null;
  return Number(source);
}

function parseAreaType(value) {
  const source = String(value ?? "").trim().toLowerCase();
  if (!source) return "";
  if (source.includes("carpet")) return "carpet";
  if (source.includes("built") || source === "bup" || source.includes("super")) return "built-up";
  return "";
}

function parseFurnishing(value) {
  const source = String(value ?? "").trim().toLowerCase();
  if (!source) return "";
  if (source.startsWith("semi")) return "semi";
  if (source.startsWith("un")) return "unfurnished";
  if (source.startsWith("furn")) return "furnished";
  return "";
}

function parseIntent(value) {
  const source = String(value ?? "").trim().toLowerCase();
  if (source === "rent" || source === "r") return "rent";
  if (source === "sale" || source === "sell" || source === "buy") return "sale";
  return "";
}

function parseDate(value) {
  const source = String(value ?? "").trim();
  let iso = "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(source)) iso = source;
  const slash = source.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
  if (!iso && slash) {
    iso = `${slash[3]}-${slash[2].padStart(2, "0")}-${slash[1].padStart(2, "0")}`;
  }
  if (!iso) return "";
  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return "";
  return iso;
}

function splitList(value) {
  return String(value ?? "")
    .split(/[|;]/)
    .map((part) => part.trim())
    .filter(Boolean)
    .slice(0, 8);
}

function rowToListing(row) {
  const id = pick(row, "id").slice(0, 40);
  if (!id || !/^[\w.-]+$/.test(id)) return null;
  const intent = parseIntent(pick(row, "intent"));
  const bhk = parseBhk(pick(row, "bhk"));
  if (!intent || bhk == null) return null;

  const priceCell = pick(row, "priceInr");
  const priceInr = parseMoney(priceCell);
  if (priceCell && priceInr == null && !/request/i.test(priceCell)) {
    console.warn(
      `Listing ${id}: could not read price "${priceCell}". Use rupees, such as 18000 or 13000000.`,
    );
  }

  const locality = pick(row, "locality").slice(0, 80) || "Pune";
  const place = (pick(row, "place") || pick(row, "address") || locality).slice(0, 160);
  const address = (pick(row, "address") || place).slice(0, 200);

  return {
    id,
    intent,
    bhk,
    locality,
    place,
    address,
    sqft: parseOptionalInt(pick(row, "sqft")),
    areaType: parseAreaType(pick(row, "areaType")),
    floor: parseOptionalInt(pick(row, "floor")),
    totalFloors: parseOptionalInt(pick(row, "totalFloors")),
    furnishing: parseFurnishing(pick(row, "furnishing")),
    parking: pick(row, "parking").slice(0, 120),
    lift: pick(row, "lift").slice(0, 80),
    priceInr,
    depositInr: parseMoney(pick(row, "depositInr")),
    negotiable: flag(pick(row, "negotiable")),
    postedAt: parseDate(pick(row, "postedAt")),
    sample: flag(pick(row, "sample")),
    highlights: splitList(pick(row, "highlights")),
    note: pick(row, "note").slice(0, 600),
  };
}

export function rowsToListings(rows) {
  const listings = [];
  const seen = new Set();
  for (const row of rows) {
    const listing = rowToListing(row);
    if (!listing || seen.has(listing.id)) continue;
    seen.add(listing.id);
    listings.push(listing);
  }
  return listings;
}

export async function loadListings(broker, fallback) {
  const url = String(broker?.sheetCsvUrl ?? "").trim();
  if (!url) return { listings: fallback, source: "local" };
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`The sheet replied with HTTP ${response.status}.`);
    const listings = rowsToListings(parseCsv(await response.text()));
    if (listings.length === 0) throw new Error("The sheet has no usable rows.");
    return { listings, source: "sheet" };
  } catch (error) {
    console.warn("Using the built-in listings. The Google Sheet could not be read.", error);
    return { listings: fallback, source: "fallback", error };
  }
}

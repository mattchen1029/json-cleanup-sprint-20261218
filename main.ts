// Writes the judged text to /output/entry.txt: the source of a Node.js 22
// program that cleans a JSON array of records from stdin.
import { writeFileSync, mkdirSync } from "node:fs";

const program = `import { readFileSync } from "node:fs";

// Read the whole input: one JSON array of record objects.
const records = JSON.parse(readFileSync(0, "utf8"));

// Keep the first record seen for each id; later duplicates are dropped,
// whatever data they carry. One pass, indexed by id in a Map (whose keys
// also treat -0 and 0 as the same id, as numeric equality does).
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) {
    firstById.set(record.id, record);
  }
}

// Sort the survivors by ascending numeric id. Comparing with < and >
// (rather than subtracting) keeps negative and large safe-integer ids
// in exact numeric order.
const cleaned = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0
);

// Every field of each surviving record is preserved as parsed.
process.stdout.write(JSON.stringify(cleaned) + "\\n");
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", program);

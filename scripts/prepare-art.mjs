// Copies the audited 256x144 AVIF thumbnails into public/art/ under semantic
// names, and emits a manifest with real byte sizes. Run once: node scripts/prepare-art.mjs
import { readdirSync, statSync, mkdirSync, copyFileSync, writeFileSync } from "node:fs";
import { join, basename } from "node:path";

const ROOT = process.cwd();
const SRC = join(ROOT, "artworks_extracted");
const OUT = join(ROOT, "public", "art");

const MAP = {
  "igallery_gta-6-artworks_gta-6-cover-art-official-landscape-144.avif": "cover-landscape.avif",
  "igallery_gta-6-artworks_gta-6-logo-official-artwork-144.avif": "logo.avif",

  "igallery_gta-6-artworks_postcard-vicecity-144.avif": "postcard-vice-city.avif",
  "igallery_gta-6-artworks_postcard-ambrosia-144.avif": "postcard-ambrosia.avif",
  "igallery_gta-6-artworks_postcard-grassrivers-144.avif": "postcard-grassrivers.avif",
  "igallery_gta-6-artworks_postcard-leonidakeys-144.avif": "postcard-leonida-keys.avif",
  "igallery_gta-6-artworks_postcard-mountkalaganationalpark-144.avif": "postcard-mount-kalaga.avif",
  "igallery_gta-6-artworks_postcard-portgellhorn-144.avif": "postcard-port-gellhorn.avif",

  "igallery_gta-6-artworks_places-vicecity-background-144.avif": "region-vice-city.avif",
  "igallery_gta-6-artworks_places-ambrosia-background-144.avif": "region-ambrosia.avif",
  "igallery_gta-6-artworks_places-grassrivers-background-144.avif": "region-grassrivers.avif",
  "igallery_gta-6-artworks_places-leonidakeys-background-144.avif": "region-leonida-keys.avif",
  "igallery_gta-6-artworks_places-mountkalaga-background-144.avif": "region-mount-kalaga.avif",
  "igallery_gta-6-artworks_places-portgellhorn-background-144.avif": "region-port-gellhorn.avif",

  "igallery_gta-6-artworks_gta6-artwork-1-background-144.avif": "sky-gradient.avif",
  "igallery_gta-6-artworks_gta6-artwork-1-background-16-9-144.avif": "sky-16-9.avif",
  "igallery_gta-6-artworks_gta6-artwork-1-background-9-16-144.avif": "sky-9-16.avif",

  "igallery_gta-6-artworks_gta-6-cover-shard-alligator-144.avif": "shard-alligator.avif",
  "igallery_gta-6-artworks_gta-6-cover-shard-bike-144.avif": "shard-bike.avif",
  "igallery_gta-6-artworks_gta-6-cover-shard-boat-144.avif": "shard-boat.avif",
  "igallery_gta-6-artworks_gta-6-cover-shard-boobie-144.avif": "shard-boobie.avif",
  "igallery_gta-6-artworks_gta-6-cover-shard-car-144.avif": "shard-car.avif",
  "igallery_gta-6-artworks_gta-6-cover-shard-girl-144.avif": "shard-girl.avif",
  "igallery_gta-6-artworks_gta-6-cover-shard-helicopter-144.avif": "shard-helicopter.avif",
  "igallery_gta-6-artworks_gta-6-cover-shard-raul-144.avif": "shard-raul.avif",

  "igallery_gta-6-artworks_boobieike-144.avif": "char-boobie.avif",
  "igallery_gta-6-artworks_calhampton-144.avif": "char-cal-hampton.avif",
  "igallery_gta-6-artworks_gta-6-artwork-jason-and-lucia-03-144.avif": "char-jason-lucia.avif",
  "igallery_gta-6-artworks_gta-6-jason-lucia-rooftop-144.avif": "char-jason-lucia-rooftop.avif",
  "igallery_gta-6-artworks_gta-6-official-artwork-no-logo-144.avif": "art-no-logo.avif",
};

function walk(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

mkdirSync(OUT, { recursive: true });

const seen = new Map();
const written = [];
const duplicates = [];
const unmapped = [];

for (const file of walk(SRC)) {
  const name = basename(file);
  if (!name.endsWith(".avif")) continue;
  const dest = MAP[name];
  if (!dest) {
    unmapped.push(name);
    continue;
  }
  if (seen.has(dest)) {
    duplicates.push({ dest, kept: seen.get(dest).src, dropped: file });
    continue;
  }
  copyFileSync(file, join(OUT, dest));
  const rec = { dest, src: file, bytes: statSync(file).size };
  seen.set(dest, rec);
  written.push(rec);
}

const manifest = {
  generatedAt: new Date().toISOString(),
  note:
    "Every file is an official Rockstar gallery thumbnail at its native size " +
    "(256x144, one at 192x144). Never displayed larger than native.",
  files: written
    .map(({ dest, bytes }) => ({ path: `/art/${dest}`, bytes }))
    .sort((a, b) => a.path.localeCompare(b.path)),
};
writeFileSync(join(ROOT, "src", "config", "artManifest.json"), JSON.stringify(manifest, null, 2));

console.log(`written=${written.length} dupes=${duplicates.length} unmapped=${unmapped.length}`);
console.log(`totalBytes=${written.reduce((n, w) => n + w.bytes, 0)}`);
if (duplicates.length) console.log("dupes:", duplicates.map((d) => d.dest).join(","));
if (unmapped.length) console.log("unmapped:", unmapped.join(","));

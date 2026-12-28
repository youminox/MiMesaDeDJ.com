#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for MiMesaDeDJ.com
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `mimesadedj-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) at 840x560 and logs distinct visual specs in data/used-image-prompts.json.
 *
 * Usage:
 *   node scripts/generate-image.mjs --slug <slug>
 *   node scripts/generate-image.mjs --all-required
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/mimesadedj-images";
const TOKEN = process.env.MMDJ_IMG_TOKEN || "mmdj-img-2026";
const MAX_BYTES = 100 * 1024;
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm eye-level DJ booth framing with crisp foreground depth of field",
  "50mm shallow depth-of-field macro close-up focusing on jog wheel rims and brushed faders",
  "three-quarter elevated booth perspective showing symmetrical studio monitors and deck",
  "45-degree diagonal overhead tabletop flat-lay on dark walnut DJ furniture",
  "85mm tight editorial portrait framing highlighting tactile rotary EQ knobs and cue buttons",
  "low-angle dynamic view across sleek folding DJ facade and ambient LED beams",
  "horizontal editorial lifestyle view inside a stylish Spanish apartment DJ corner",
  "clean side-profile angle emphasizing sturdy turntable platter and S-shaped tonearm",
  "wide daylight home studio framing capturing organized booth ergonomics and vinyl shelves",
  "angled live event booth perspective with active PA speaker cabinet on tripod in soft bokeh",
];

const LIGHTINGS = [
  "soft diffused afternoon daylight grazing matte anodized aluminum and rubberized knobs",
  "warm amber studio tungsten lamp balanced with subtle deep cobalt LED edge glow",
  "crisp overcast studio skylight highlighting textured speaker cones and metal chassis",
  "moody intimate lounge rim light with soft crimson and warm cream contrast",
  "golden late-afternoon window sunbeams across oak desk and matte black hardware",
  "clean neutral editorial softbox lighting showcasing realistic hardware geometry",
  "subtle evening club ambiance with gentle warm practical backlighting and crisp shadows",
];

const SETTINGS = [
  "minimalist oak wood DJ desk in a sunlit modern Madrid apartment with vinyl records",
  "refined dark walnut home studio booth with acoustic wooden slat wall panels",
  "sleek mobile wedding and private event corner with black folding DJ facade",
  "intimate underground club booth desk with brushed steel surface and coiled XLR cables",
  "bright Scandinavian birch desk setup next to acoustic isolation monitor pads",
  "contemporary living room listening corner with warm sandstone plaster wall and houseplants",
  "compact creative bedroom DJ tabletop with organized laptop stand and headphones hook",
  "editorial acoustic room with matte slate table, warm curtains, and soft ambient glow",
  "modern outdoor terrace twilight DJ setup with portable speaker and warm string lights",
  "clean technical audio workbench displaying precision metal connectors and carry case",
];

const PALETTES = [
  "matte black, warm cream paper, brushed aluminum, subtle crimson cue accent",
  "anodized graphite, deep cobalt blue LED glow, natural oak, soft ivory",
  "satin obsidian, ochre kevlar cone gold, dark walnut, warm sandstone",
  "charcoal metal, brushed silver, warm tungsten amber, deep slate",
  "matte carbon, subtle burgundy cue glow, smoked oak, clean alabaster",
  "midnight navy shadow, metallic bronze, pale birch wood, soft white",
  "deep espresso, matte titanium, subtle cobalt reflection, warm beige",
  "matte black hardware, soft emerald VU meter glow, terracotta wall tone, light wood",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function countExistingImages() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

async function compressUnderLimit(inputBuf, outPath) {
  let quality = 80;
  let width = 840;
  let height = 560;
  let buf = await sharp(inputBuf)
    .resize(width, height, { fit: "cover", position: "center" })
    .webp({ quality, effort: 6 })
    .toBuffer();

  while (buf.length >= MAX_BYTES && quality > 38) {
    quality -= 6;
    buf = await sharp(inputBuf)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }

  if (buf.length >= MAX_BYTES) {
    width = 760;
    height = 506;
    buf = await sharp(inputBuf)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality: 52, effort: 6 })
      .toBuffer();
  }

  fs.writeFileSync(outPath, buf);
  return { bytes: buf.length, width, height, quality };
}

async function generateOne(item, indexOffset) {
  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath) && fs.statSync(outPath).size < MAX_BYTES) {
    console.log(`[SKIP] ${item.slug}.webp already exists (${(fs.statSync(outPath).size / 1024).toFixed(1)} KB)`);
    return true;
  }

  const existingCount = countExistingImages();
  if (existingCount >= MAX_TOTAL_IMAGES) {
    throw new Error(`HARD CAP REACHED: ${existingCount}/${MAX_TOTAL_IMAGES} images already exist. Refusing API call.`);
  }

  if (item.type !== "transactional" || !item.requiresImage) {
    throw new Error(`Refusing image generation for non-required item: ${item.slug}`);
  }

  const used = loadUsedPrompts();
  const angle = CAMERA_ANGLES[indexOffset % CAMERA_ANGLES.length];
  const lighting = LIGHTINGS[(indexOffset * 3 + 1) % LIGHTINGS.length];
  const setting = SETTINGS[(indexOffset * 2 + 2) % SETTINGS.length];
  const palette = PALETTES[(indexOffset * 5 + 1) % PALETTES.length];

  const prompt = [
    item.uniqueVisualBrief || `Photorealistic editorial photo of ${item.primaryKeyword}`,
    `Setting: ${setting}`,
    `Lighting: ${lighting}`,
    `Camera angle: ${angle}`,
    `Color palette: ${palette}`,
    "Ultra-realistic commercial hardware photography, zero readable text, zero logos, zero watermarks.",
  ].join(". ");

  console.log(`[GEN ${existingCount + 1}/${MAX_TOTAL_IMAGES}] Generating ${item.slug}...`);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-mmdj-token": TOKEN,
    },
    body: JSON.stringify({
      slug: item.slug,
      prompt,
      size: "landscape",
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok || !data?.b64_json) {
    throw new Error(`API error for ${item.slug}: ${JSON.stringify(data).slice(0, 300)}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const comp = await compressUnderLimit(rawBuf, outPath);
  if (comp.bytes >= MAX_BYTES) {
    throw new Error(`Compressed image ${item.slug}.webp still >= 100 KB (${comp.bytes} bytes)`);
  }

  const nextUsed = used.filter((u) => u.slug !== item.slug);
  nextUsed.push({
    slug: item.slug,
    cluster: item.cluster,
    subject: item.uniqueVisualBrief,
    setting,
    lighting,
    cameraAngle: angle,
    palette,
    bytes: comp.bytes,
    dimensions: `${comp.width}x${comp.height}`,
    model: "gpt-image-2.5-flare",
    quality: "low",
    createdAt: new Date().toISOString(),
  });
  saveUsedPrompts(nextUsed);

  console.log(
    `[OK] ${item.slug}.webp saved (${(comp.bytes / 1024).toFixed(1)} KB, ${comp.width}x${comp.height}, q=${comp.quality})`
  );
  return true;
}

async function main() {
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const required = plan.filter((p) => p.type === "transactional" && p.requiresImage);

  if (required.length > MAX_TOTAL_IMAGES) {
    throw new Error(`Plan requests ${required.length} images, exceeding hard limit ${MAX_TOTAL_IMAGES}`);
  }

  const slugFlag = process.argv.indexOf("--slug");
  const allFlag = process.argv.includes("--all-required");

  if (slugFlag !== -1) {
    const slug = process.argv[slugFlag + 1];
    const idx = required.findIndex((r) => r.slug === slug);
    if (idx === -1) throw new Error(`Slug ${slug} not found among required image items.`);
    await generateOne(required[idx], idx);
  } else if (allFlag) {
    for (let i = 0; i < required.length; i++) {
      await generateOne(required[i], i);
    }
    console.log(`\nALL REQUIRED IMAGES COMPLETE: ${countExistingImages()}/${MAX_TOTAL_IMAGES}`);
  } else {
    console.log("Usage: node scripts/generate-image.mjs --slug <slug> | --all-required");
  }
}

main().catch((err) => {
  console.error("IMAGE PIPELINE ERROR:", err.message);
  process.exit(1);
});

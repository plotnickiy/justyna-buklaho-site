import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "public", "redesign", "antigravity-kit");
const OUT_DIR = path.join(ROOT, "public", "images", "botanical-kit");

fs.mkdirSync(OUT_DIR, { recursive: true });

async function whiteToTransparentPng(inputBuf) {
  const { data, info } = await sharp(inputBuf)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    if (lum > 246) {
      data[i + 3] = 0;
    } else if (lum > 228) {
      const factor = (246 - lum) / 18;
      data[i + 3] = Math.round(255 * Math.min(1, Math.max(0, factor)));
    }
  }

  return sharp(data, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .png()
    .toBuffer();
}

async function sliceItem(sheetFile, rect, outFile, options = {}) {
  const srcPath = path.join(SRC_DIR, sheetFile);
  let pipeline = sharp(srcPath).extract(rect);
  if (options.flop) {
    pipeline = pipeline.flop();
  }
  const croppedBuf = await pipeline.png().toBuffer();
  const alphaBuf = await whiteToTransparentPng(croppedBuf);

  const trimmedBuf = await sharp(alphaBuf)
    .trim({ threshold: 10 })
    .extend({
      top: 6,
      bottom: 6,
      left: 6,
      right: 6,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .webp({ quality: 88, alphaQuality: 95 })
    .toBuffer();

  const outPath = path.join(OUT_DIR, outFile);
  fs.writeFileSync(outPath, trimmedBuf);
  const meta = await sharp(outPath).metadata();
  console.log(`Saved ${outFile}: ${meta.width}x${meta.height} (${trimmedBuf.length} B)`);
}

async function main() {
  // 1. sheet_01_logo_accents.png (1376x768)
  await sliceItem("sheet_01_logo_accents.png", { left: 60, top: 40, width: 480, height: 690 }, "logo-umbel.webp");
  await sliceItem("sheet_01_logo_accents.png", { left: 560, top: 200, width: 300, height: 360 }, "accent-heart-leaf.webp");
  await sliceItem("sheet_01_logo_accents.png", { left: 920, top: 180, width: 400, height: 400 }, "accent-sprig.webp");

  // 2. sheet_02_help_icons.png (1024x1024)
  await sliceItem("sheet_02_help_icons.png", { left: 0, top: 0, width: 512, height: 512 }, "help-crisis.webp");
  await sliceItem("sheet_02_help_icons.png", { left: 512, top: 0, width: 512, height: 512 }, "help-perinatal.webp");
  await sliceItem("sheet_02_help_icons.png", { left: 0, top: 512, width: 512, height: 512 }, "help-parents.webp");
  await sliceItem("sheet_02_help_icons.png", { left: 512, top: 512, width: 512, height: 512 }, "help-empathy.webp");

  // 3. sheet_03_process_steps.png (1376x768)
  await sliceItem("sheet_03_process_steps.png", { left: 20, top: 20, width: 445, height: 455 }, "step-understand.webp");
  await sliceItem("sheet_03_process_steps.png", { left: 465, top: 20, width: 450, height: 455 }, "step-accompany.webp");
  await sliceItem("sheet_03_process_steps.png", { left: 915, top: 20, width: 445, height: 455 }, "step-strengthen.webp");
  await sliceItem("sheet_03_process_steps.png", { left: 10, top: 475, width: 1356, height: 280 }, "process-vine.webp");

  // 4. sheet_04_large_branches.png (1376x768)
  await sliceItem("sheet_04_large_branches.png", { left: 40, top: 15, width: 360, height: 735 }, "branch-sidebar.webp");
  await sliceItem(
    "sheet_04_large_branches.png",
    { left: 410, top: 15, width: 600, height: 740 },
    "branch-hero-corner.webp",
    { flop: true }
  );
  await sliceItem("sheet_04_large_branches.png", { left: 1015, top: 40, width: 335, height: 700 }, "branch-offer-sprig.webp");

  // 5. sheet_05_dividers_contact.png (1376x768)
  await sliceItem("sheet_05_dividers_contact.png", { left: 40, top: 40, width: 1296, height: 170 }, "divider-heart.webp");
  await sliceItem("sheet_05_dividers_contact.png", { left: 40, top: 210, width: 1296, height: 235 }, "divider-umbel.webp");
  await sliceItem("sheet_05_dividers_contact.png", { left: 60, top: 455, width: 290, height: 275 }, "icon-phone.webp");
  await sliceItem("sheet_05_dividers_contact.png", { left: 370, top: 455, width: 310, height: 275 }, "icon-mail.webp");
  await sliceItem("sheet_05_dividers_contact.png", { left: 700, top: 455, width: 290, height: 275 }, "icon-pin.webp");
  await sliceItem("sheet_05_dividers_contact.png", { left: 1010, top: 455, width: 300, height: 275 }, "icon-calendar.webp");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

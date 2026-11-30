const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const root = path.resolve(__dirname, "..");
const imageDir = path.join(root, "images", "dimitra-december-2026");
const logoPath = "C:\\Users\\Rohit\\Pictures\\dimitralogo2023.svg";

async function main() {
  const filenames = fs.readdirSync(imageDir).filter((name) => name.endsWith(".png")).sort();
  if (filenames.length !== 13) throw new Error(`Expected 13 images, found ${filenames.length}.`);

  for (const filename of filenames) {
    const target = path.join(imageDir, filename);
    const input = await sharp(target).png().toBuffer();
    const meta = await sharp(input).metadata();
    const logoWidth = Math.round(meta.width * 0.27);
    const margin = Math.round(meta.width * 0.045);
    const logo = await sharp(logoPath, { density: 300 })
      .resize({ width: logoWidth })
      .png()
      .toBuffer();
    const logoMeta = await sharp(logo).metadata();
    const plaquePaddingX = Math.round(meta.width * 0.018);
    const plaquePaddingY = Math.round(meta.width * 0.012);
    const plaqueWidth = logoMeta.width + plaquePaddingX * 2;
    const plaqueHeight = logoMeta.height + plaquePaddingY * 2;
    const plaque = Buffer.from(
      `<svg width="${plaqueWidth}" height="${plaqueHeight}" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="${plaqueWidth - 2}" height="${plaqueHeight - 2}" rx="10" fill="#f2ead8" fill-opacity="0.93" stroke="#1e4d2b" stroke-width="3"/></svg>`
    );

    await sharp(input)
      .composite([
        { input: plaque, left: meta.width - margin - plaqueWidth, top: meta.height - margin - plaqueHeight },
        { input: logo, left: meta.width - margin - plaqueWidth + plaquePaddingX, top: meta.height - margin - plaqueHeight + plaquePaddingY }
      ])
      .png({ compressionLevel: 9 })
      .toFile(`${target}.tmp.png`);
    fs.renameSync(`${target}.tmp.png`, target);
  }

  console.log(`Added the exact Dimitra logo to ${filenames.length} images.`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});

const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const root = path.resolve(__dirname, "..");
const imageDir = path.join(root, "images", "dimitra-december-2026");
const previewDir = path.join(root, "previews");
const files = fs.readdirSync(imageDir).filter((name) => name.endsWith(".png")).sort();

async function main() {
  if (files.length !== 13) throw new Error(`Expected 13 campaign images, found ${files.length}.`);
  fs.mkdirSync(previewDir, { recursive: true });

  const columns = 4;
  const cellWidth = 300;
  const cellHeight = 370;
  const thumbWidth = 272;
  const thumbHeight = 340;
  const composites = [];

  for (const [index, file] of files.entries()) {
    const source = path.join(imageDir, file);
    const metadata = await sharp(source).metadata();
    const ratio = metadata.width / metadata.height;
    if (Math.abs(ratio - 0.8) > 0.015) {
      throw new Error(`${file} is ${metadata.width}×${metadata.height}; expected a 4:5 portrait ratio.`);
    }
    const thumbnail = await sharp(source)
      .resize(thumbWidth, thumbHeight, { fit: "cover" })
      .jpeg({ quality: 88, chromaSubsampling: "4:4:4" })
      .toBuffer();
    composites.push({
      input: thumbnail,
      left: (index % columns) * cellWidth + 14,
      top: Math.floor(index / columns) * cellHeight + 15
    });
  }

  const output = path.join(previewDir, "dimitra-december-2026-contact-sheet.jpg");
  await sharp({
    create: {
      width: columns * cellWidth,
      height: 4 * cellHeight,
      channels: 3,
      background: "#1f3327"
    }
  })
    .composite(composites)
    .jpeg({ quality: 90, chromaSubsampling: "4:4:4" })
    .toFile(output);

  console.log(`Created ${output} from ${files.length} validated 4:5 images.`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});

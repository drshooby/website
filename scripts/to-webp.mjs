// PNG → WebP (or JPEG, by the output's extension) for the stills:
// bun scripts/to-webp.mjs <in.png> <out.webp|out.jpg> [quality]
// Uses sharp, which Next.js already installs for image optimization (no
// dependency of our own).
import sharp from "sharp";

const [input, output, q = "72"] = process.argv.slice(2);
if (!input || !output) {
  console.error("usage: bun scripts/to-webp.mjs <in.png> <out.webp|out.jpg> [quality]");
  process.exit(1);
}
const quality = Number(q);
const image = sharp(input);
const encoded = /\.jpe?g$/.test(output) ? image.jpeg({ quality, mozjpeg: true }) : image.webp({ quality, effort: 6 });
const info = await encoded.toFile(output);
console.log(`${output}: ${info.width}×${info.height}, ${Math.round(info.size / 1024)} KB`);

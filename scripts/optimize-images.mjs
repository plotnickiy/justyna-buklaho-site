import sharp from "sharp";

// One-time web optimization of the source photos.
const tasks = [
  {
    src: "public/images/about-justyna-tree.png",
    dst: "public/images/about-justyna-tree.jpg",
    width: 1200,
    quality: 82,
  },
  {
    src: "public/images/hero-justyna.jpg",
    dst: "public/images/hero-justyna-optimized.jpg",
    width: 1280,
    quality: 82,
  },
  {
    src: "general_Justyna.png",
    dst: "public/images/general-justyna.jpg",
    width: 1600,
    quality: 85,
  },
  {
    src: "O mnie.png",
    dst: "public/images/o-mnie.jpg",
    width: 1600,
    quality: 85,
  },
];

for (const t of tasks) {
  await sharp(t.src)
    .resize({ width: t.width, withoutEnlargement: true })
    .jpeg({ quality: t.quality, mozjpeg: true })
    .toFile(t.dst);
  console.log(`ok: ${t.dst}`);
}

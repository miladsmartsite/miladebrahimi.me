/**
 * Roadmap 42: smaller WebP versions of large photos for srcset. Run after
 * replacing a photo (`npm run images`); the files are committed. Today:
 * the portrait (public/images/profile/milad-portrait.jpg).
 */
import sharp from 'sharp';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..', 'public');
const PHOTOS = [{ src: 'images/profile/milad-portrait.jpg', widths: [160, 320, 640, 960] }];

for (const { src, widths } of PHOTOS) {
  for (const w of widths) {
    const out = join(root, src.replace(/\.(jpe?g|png)$/i, `-${w}.webp`));
    const info = await sharp(join(root, src)).resize({ width: w }).webp({ quality: 78 }).toFile(out);
    console.log(`images: ${out.slice(root.length + 1)} ${info.width}×${info.height} ${Math.round(info.size / 1024)} KB`);
  }
}

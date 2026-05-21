import sharp from 'sharp';
import { readdirSync, statSync, mkdirSync } from 'fs';
import { join } from 'path';

const BLOG_IMG_DIR = './src/assets/img/blog';
const OUTPUT_DIR = './src/assets/img/blog_compressed';
const QUALITY = 75;
const MAX_WIDTH = 800;

// Create output folder
mkdirSync(OUTPUT_DIR, { recursive: true });

const files = readdirSync(BLOG_IMG_DIR).filter(f => f.endsWith('.webp'));

console.log(`\nCompressing ${files.length} images into: ${OUTPUT_DIR}\n`);

let totalBefore = 0;
let totalAfter = 0;

for (const file of files) {
    const inputPath = join(BLOG_IMG_DIR, file);
    const outputPath = join(OUTPUT_DIR, file);
    const sizeBefore = statSync(inputPath).size;
    totalBefore += sizeBefore;

    try {
        await sharp(inputPath)
            .resize({ width: MAX_WIDTH, withoutEnlargement: true })
            .webp({ quality: QUALITY })
            .toFile(outputPath);

        const sizeAfter = statSync(outputPath).size;
        totalAfter += sizeAfter;

        const saved = Math.round((sizeBefore - sizeAfter) / 1024);
        const percent = Math.round((1 - sizeAfter / sizeBefore) * 100);
        console.log(`✅ ${file.padEnd(45)} ${Math.round(sizeBefore / 1024)}KB → ${Math.round(sizeAfter / 1024)}KB  (-${percent}%, saved ${saved}KB)`);
    } catch (err) {
        totalAfter += sizeBefore;
        console.log(`❌ ${file} — error: ${err.message}`);
    }
}

const totalSavedKB = Math.round((totalBefore - totalAfter) / 1024);
const totalSavedMB = (totalSavedKB / 1024).toFixed(1);
console.log(`\n✅ Done! Total saved: ${totalSavedKB}KB (~${totalSavedMB}MB)`);
console.log(`   Before: ${Math.round(totalBefore / 1024)}KB  →  After: ${Math.round(totalAfter / 1024)}KB`);
console.log(`\n📁 Compressed files saved in: ${OUTPUT_DIR}`);
console.log(`   Now copy all files from blog_compressed → blog folder to replace originals.\n`);

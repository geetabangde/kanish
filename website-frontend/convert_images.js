import sharp from 'sharp';
import path from 'path';

const imgDir = 'd:/A_Rahul/project/working/completed/kanis/Frontend/website-frontend/src/assets/img/blog/';

async function convert(filename) {
  const input = path.join(imgDir, filename);
  const output = path.join(imgDir, filename.replace('.jpg', '.webp'));
  try {
    await sharp(input).webp().toFile(output);
    console.log(`Converted ${input} to ${output}`);
  } catch (err) {
    console.error(`Error converting ${filename}:`, err);
  }
}

async function run() {
  await convert('Kidney_Stones.jpg');
  await convert('Managing-Stress.jpg');
}

run();

import fs from 'fs';
import path from 'path';

const rootDir = 'public';

function getFiles(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      results.push(...getFiles(filePath));
    } else {
      if (/\.(jpg|jpeg|png)$/i.test(file)) {
        results.push(filePath);
      }
    }
  });
  return results;
}

const allImages = getFiles(rootDir);
const missingWebp = allImages.filter(img => {
  const webpPath = img.replace(/\.(jpg|jpeg|png)$/i, '.webp');
  return !fs.existsSync(webpPath);
});

console.log(JSON.stringify(missingWebp, null, 2));

const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const publicDir = path.join(__dirname, "../public");

let originalTotal = 0;
let convertedTotal = 0;
let count = 0;

async function convertImages(dir) {
  const files = fs.readdirSync(dir, {
    withFileTypes: true,
  });

  for (const file of files) {
    const filePath = path.join(dir, file.name);

    // 하위 폴더도 탐색
    if (file.isDirectory()) {
      await convertImages(filePath);
      continue;
    }

    // JPG, JPEG, PNG만 변환
    if (!/\.(jpg|jpeg|png)$/i.test(file.name)) {
      continue;
    }

    const outputPath = filePath.replace(/\.(jpg|jpeg|png)$/i, ".webp");

    // 이미 변환된 파일은 건너뛰기
    if (fs.existsSync(outputPath)) continue;

    try {
      await sharp(filePath)
        .rotate()
        .resize({
          width: 1920,
          withoutEnlargement: true,
        })
        .webp({
          quality: 85,
        })
        .toFile(outputPath);

      const originalSize = fs.statSync(filePath).size;
      const convertedSize = fs.statSync(outputPath).size;

      originalTotal += originalSize;
      convertedTotal += convertedSize;
      count++;

      console.log(`${file.name} → ${path.basename(outputPath)}`);

      console.log(
        `${(originalSize / 1024).toFixed(1)}KB → ` +
          `${(convertedSize / 1024).toFixed(1)}KB`,
      );
    } catch (error) {
      console.error(`변환 실패: ${filePath}`, error.message);
    }
  }
}

convertImages(publicDir)
  .then(() => {
    console.log("\n===== 변환 완료 =====");
    console.log(`변환 이미지: ${count}장`);
    console.log(`기존 용량: ${(originalTotal / 1024 / 1024).toFixed(2)}MB`);
    console.log(`변환 용량: ${(convertedTotal / 1024 / 1024).toFixed(2)}MB`);

    if (originalTotal > 0) {
      console.log(
        `절감률: ${((1 - convertedTotal / originalTotal) * 100).toFixed(1)}%`,
      );
    }
  })
  .catch(console.error);

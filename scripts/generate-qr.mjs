import QRCode from "qrcode";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const targetUrl = process.argv[2] || "https://only-for-you.vercel.app/for/for-you";
const outputDir = path.join(__dirname, "..", "public", "generated");
const outputPath = path.join(outputDir, "love-gift-qr.png");

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function main() {
  try {
    await QRCode.toFile(outputPath, targetUrl, {
      errorCorrectionLevel: "H",
      margin: 3,
      width: 1600,
      color: {
        dark: "#0b0710",
        light: "#ffffff",
      },
    });

    console.log("==========================================");
    console.log("QR generated successfully.");
    console.log(`URL:    ${targetUrl}`);
    console.log(`Output: ${outputPath}`);
    console.log("==========================================");
  } catch (err) {
    console.error("Error generating QR code:", err);
    process.exit(1);
  }
}

main();

import QRCode from "qrcode";

export async function generateQRCodeDataURL(url: string): Promise<string> {
  try {
    return await QRCode.toDataURL(url, {
      errorCorrectionLevel: "H",
      margin: 2,
      scale: 10,
      color: {
        dark: "#0b0710",
        light: "#ffffff",
      },
    });
  } catch (err) {
    console.error("Failed to generate QR code data URL:", err);
    throw err;
  }
}

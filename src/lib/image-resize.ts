const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

const MAX_INPUT_FILE_BYTES = 15 * 1024 * 1024;
const MAX_OUTPUT_DATA_URL_LENGTH = 6_500_000;

export async function resizeImageToDataUrl(
  file: File,
  maxSide = 1600,
  quality = 0.86,
): Promise<{ dataUrl: string; outputBytes: number }> {
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    throw new Error("Unsupported file type. Please choose a JPG, PNG, or WebP image.");
  }

  if (file.size > MAX_INPUT_FILE_BYTES) {
    throw new Error("Source file is too large (max 15 MB).");
  }

  const objectUrl = URL.createObjectURL(file);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const element = new Image();
      element.onload = () => resolve(element);
      element.onerror = () => reject(new Error("Could not decode that image file."));
      element.src = objectUrl;
    });

    const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("Canvas image processing is not supported in this browser.");
    }

    ctx.drawImage(img, 0, 0, width, height);

    const outputMime = file.type === "image/png" ? "image/png" : "image/jpeg";
    let dataUrl = canvas.toDataURL(outputMime, quality);

    if (
      outputMime === "image/png" &&
      dataUrl.length > MAX_OUTPUT_DATA_URL_LENGTH
    ) {
      dataUrl = canvas.toDataURL("image/webp", quality);
    }

    if (dataUrl.length > MAX_OUTPUT_DATA_URL_LENGTH) {
      dataUrl = canvas.toDataURL("image/jpeg", 0.78);
    }

    const base64 = dataUrl.split(",")[1] ?? "";
    const outputBytes = Math.floor((base64.length * 3) / 4);
    return { dataUrl, outputBytes };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

"use client";

/**
 * Resizes and compresses an image in the browser before upload, so product
 * photos stay fast to load and small enough for WhatsApp's link-preview
 * crawler to fetch (which silently drops oversized images). Always outputs
 * a .jpg, regardless of the source file's name or format.
 */
export async function compressImage(file: File, maxDimension = 2000, quality = 0.82): Promise<File> {
  // Non-image files (shouldn't happen given the <input accept>) pass through untouched.
  if (!file.type.startsWith("image/")) return file;

  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) return file; // Fall back to the original rather than block the upload.

  const scale = Math.min(1, maxDimension / Math.max(bitmap.width, bitmap.height));
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return file;
  ctx.drawImage(bitmap, 0, 0, width, height);

  const blob: Blob | null = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));
  if (!blob) return file;

  const newName = file.name.replace(/\.[^.]+$/, "") + ".jpg";
  return new File([blob], newName, { type: "image/jpeg" });
}

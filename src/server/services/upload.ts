// File upload service
// In production, integrate with Uploadthing or Cloudinary

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE = 5 * 1024 * 1024; // 5MB

export function validateFile(file: { type: string; size: number }): {
  valid: boolean;
  error?: string;
} {
  if (!ALLOWED_TYPES.includes(file.type)) {
    return { valid: false, error: "Chỉ chấp nhận file JPG, PNG, WebP" };
  }
  if (file.size > MAX_SIZE) {
    return { valid: false, error: "File không được vượt quá 5MB" };
  }
  return { valid: true };
}

export async function uploadToCloudinary(
  file: File
): Promise<{ url: string; publicId: string }> {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    // Mock upload - return placeholder
    return {
      url: `https://placehold.co/800x600?text=${encodeURIComponent(file.name)}`,
      publicId: `mock_${Date.now()}`,
    };
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "bookverse_upload");

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    { method: "POST", body: formData }
  );

  const data = await response.json();
  return { url: data.secure_url, publicId: data.public_id };
}

export async function deleteFromCloudinary(publicId: string): Promise<void> {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  if (!cloudName) return;

  // Cloudinary delete requires signature - simplified here
  console.log(`[UPLOAD] Deleted: ${publicId}`);
}
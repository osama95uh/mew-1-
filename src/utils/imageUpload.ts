/**
 * Client-side image compression and conversion utility.
 * Optimizes high-resolution camera/device photos into crisp, lightweight WebP/JPEG data URLs.
 * This guarantees fast loading, persistent storage in IndexedDB, and zero upload timeouts.
 */

export interface ProcessedImage {
  id: string;
  dataUrl: string;
  name: string;
  size: number;
}

export async function processImageFile(file: File, maxWidth = 1200, maxHeight = 1500, quality = 0.85): Promise<string> {
  return new Promise((resolve, reject) => {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      reject(new Error('অনুগ্রহ করে শুধুমাত্র ছবি ফাইল নির্বাচন করুন (JPEG, PNG, WEBP)'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('ছবি পড়তে সমস্যা হয়েছে'));
    reader.onload = (event) => {
      const img = new Image();
      img.onerror = () => reject(new Error('ছবির ডেটা লোড করা যায়নি'));
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        // Calculate aspect ratio preserving dimensions
        if (width > maxWidth || height > maxHeight) {
          if (width / height > maxWidth / maxHeight) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          } else {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          // Fallback to original data URL if canvas is unavailable
          resolve(event.target?.result as string);
          return;
        }

        // Use high quality image smoothing
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, width, height);

        // Try webp first, fallback to jpeg
        let outputDataUrl: string;
        try {
          outputDataUrl = canvas.toDataURL('image/webp', quality);
          if (!outputDataUrl.startsWith('data:image/webp')) {
            outputDataUrl = canvas.toDataURL('image/jpeg', quality);
          }
        } catch {
          outputDataUrl = canvas.toDataURL('image/jpeg', quality);
        }

        resolve(outputDataUrl);
      };

      img.src = event.target?.result as string;
    };

    reader.readAsDataURL(file);
  });
}

export async function processMultipleImageFiles(files: FileList | File[]): Promise<string[]> {
  const fileArray = Array.from(files);
  const results: string[] = [];

  for (const file of fileArray) {
    if (file.type.startsWith('image/')) {
      try {
        const dataUrl = await processImageFile(file);
        results.push(dataUrl);
      } catch (err) {
        console.error('Failed to process image file:', file.name, err);
      }
    }
  }

  return results;
}

export function isDataUrl(str: string): boolean {
  return typeof str === 'string' && str.startsWith('data:image/');
}

export function dataUrlToBlob(dataUrl: string): Blob {
  const arr = dataUrl.split(',');
  const mimeMatch = arr[0].match(/:(.*?);/);
  const mime = mimeMatch ? mimeMatch[1] : 'image/webp';
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new Blob([u8arr], { type: mime });
}

export async function processImageFileToBlob(
  file: File,
  maxWidth = 1200,
  maxHeight = 1500,
  quality = 0.85
): Promise<Blob> {
  const dataUrl = await processImageFile(file, maxWidth, maxHeight, quality);
  return dataUrlToBlob(dataUrl);
}

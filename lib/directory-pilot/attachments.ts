export const photoDataLimit = 1_500_000;
export const resumeSizeLimit = 2 * 1024 * 1024;

export async function preparePhoto(file: File) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size > 10 * 1024 * 1024) {
    throw new Error("Choose a JPG, PNG, or WebP file under 10 MB.");
  }
  const image = await createImageBitmap(file);
  try {
    const ratio = Math.min(1, 1400 / Math.max(image.width, image.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.width * ratio));
    canvas.height = Math.max(1, Math.round(image.height * ratio));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("This browser couldn’t prepare the image.");
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const data = canvas.toDataURL("image/webp", 0.82);
    if (data.length > photoDataLimit) throw new Error("Choose a smaller photo.");
    return data;
  } finally {
    image.close();
  }
}

export function prepareResume(file: File) {
  if (!/\.pdf$/i.test(file.name) || file.size < 1 || file.size > resumeSizeLimit) {
    throw new Error("Choose a PDF resume up to 2 MB.");
  }
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => typeof reader.result === "string"
      ? resolve(reader.result)
      : reject(new Error("This browser couldn’t read the resume."));
    reader.onerror = () => reject(new Error("This browser couldn’t read the resume."));
    reader.readAsDataURL(file.slice(0, file.size, "application/pdf"));
  });
}

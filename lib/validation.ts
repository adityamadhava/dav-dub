export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

export const MAX_RESUME_SIZE_MB = 5;
export const ALLOWED_RESUME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export function validateResumeFile(file: File | null): string | null {
  if (!file) return "Resume/CV is required.";
  if (!ALLOWED_RESUME_TYPES.includes(file.type)) {
    return "Please upload a PDF or Word document (.pdf, .doc, .docx).";
  }
  if (file.size > MAX_RESUME_SIZE_MB * 1024 * 1024) {
    return `File size must be under ${MAX_RESUME_SIZE_MB}MB.`;
  }
  return null;
}

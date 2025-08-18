
export const sanitizeInput = (input: string): string => {
  // Remove leading/trailing spaces
  let sanitized = input.trim();

  // Remove potentially unsafe characters (optional)
  sanitized = sanitized.replace(/[<>$'"]/g, "");

  // Limit length
  if (sanitized.length > 50) {
    sanitized = sanitized.slice(0, 50);
  }

  return encodeURIComponent(sanitized);
};

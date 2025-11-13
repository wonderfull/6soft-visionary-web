export const hashSHA256 = async (value: string) => {
  if (typeof crypto === "undefined" || !crypto.subtle) {
    throw new Error("Secure hashing is not supported in this environment.");
  }

  const encoder = new TextEncoder();
  const data = encoder.encode(value);
  const digest = await crypto.subtle.digest("SHA-256", data);

  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
};

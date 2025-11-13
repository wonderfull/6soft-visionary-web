import { hashSHA256 } from "./crypto";

const CREDENTIALS_KEY = "sixsoft.auth.credentials";

export type StoredCredential = {
  id: string;
  identifier: string;
  passwordHash: string;
  createdAt: number;
};

const normalizeIdentifier = (value: string) => value.trim().toLowerCase();

const readCredentials = (): StoredCredential[] => {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const payload = window.localStorage.getItem(CREDENTIALS_KEY);
    if (!payload) {
      return [];
    }

    const parsed = JSON.parse(payload) as StoredCredential[];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.warn("Unable to read stored credentials", error);
    return [];
  }
};

const writeCredentials = (credentials: StoredCredential[]) => {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(CREDENTIALS_KEY, JSON.stringify(credentials));
  } catch (error) {
    console.warn("Unable to persist credentials", error);
    throw new Error("Unable to save credentials. Please retry.");
  }
};

export const listCredentials = () => readCredentials();

export const removeCredential = (id: string) => {
  const next = readCredentials().filter((credential) => credential.id !== id);
  writeCredentials(next);
  return next;
};

export const registerCredential = async (identifier: string, password: string) => {
  const normalized = normalizeIdentifier(identifier);
  if (!normalized) {
    throw new Error("Identifier is required.");
  }

  if (!password.trim()) {
    throw new Error("Password is required.");
  }

  const credentials = readCredentials();
  if (credentials.some((entry) => normalizeIdentifier(entry.identifier) === normalized)) {
    throw new Error("Identifier is already registered.");
  }

  const passwordHash = await hashSHA256(password);
  const record: StoredCredential = {
    id: crypto.randomUUID?.() ?? `${Date.now()}`,
    identifier: identifier.trim(),
    passwordHash,
    createdAt: Date.now(),
  };

  writeCredentials([...credentials, record]);
  return record;
};

export const verifyCredential = async (identifier: string, password: string) => {
  const normalized = normalizeIdentifier(identifier);
  const credentials = readCredentials();
  const existing = credentials.find(
    (entry) => normalizeIdentifier(entry.identifier) === normalized
  );

  if (!existing) {
    return false;
  }

  const passwordHash = await hashSHA256(password);
  return passwordHash === existing.passwordHash;
};

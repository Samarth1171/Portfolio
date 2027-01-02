import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "portfolio_admin";
const MAX_AGE_SEC = 60 * 60 * 24 * 3;
const WINDOW_MS = 15 * 60 * 1000;
const MAX_TRIES = 5;

type Attempt = { count: number; resetAt: number };

const attempts = new Map<string, Attempt>();

export function adminSlug() {
  return process.env.ADMIN_SLUG?.trim() || "";
}

export function adminConfigured() {
  return Boolean(adminSlug() && (process.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD_HASH));
}

function sessionSecret() {
  return process.env.ADMIN_PASSWORD_HASH || process.env.ADMIN_PASSWORD || "";
}

function hashPassword(password: string, salt: string) {
  return scryptSync(password, salt, 32).toString("hex");
}

export function verifyPassword(password: string) {
  const storedHash = process.env.ADMIN_PASSWORD_HASH;
  if (storedHash?.startsWith("scrypt$")) {
    const [, salt, hash] = storedHash.split("$");
    if (!salt || !hash) return false;
    const next = Buffer.from(hashPassword(password, salt), "hex");
    const prev = Buffer.from(hash, "hex");
    return next.length === prev.length && timingSafeEqual(next, prev);
  }
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  const salt = "portfolio-admin";
  const next = Buffer.from(hashPassword(password, salt), "hex");
  const prev = Buffer.from(hashPassword(expected, salt), "hex");
  return next.length === prev.length && timingSafeEqual(next, prev);
}

export function loginAllowed(ip: string) {
  const now = Date.now();
  const current = attempts.get(ip);
  if (!current || current.resetAt < now) {
    attempts.set(ip, { count: 0, resetAt: now + WINDOW_MS });
    return true;
  }
  return current.count < MAX_TRIES;
}

export function recordLoginFailure(ip: string) {
  const now = Date.now();
  const current = attempts.get(ip);
  if (!current || current.resetAt < now) {
    attempts.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return;
  }
  current.count += 1;
}

export function clearLoginFailures(ip: string) {
  attempts.delete(ip);
}

function sign(payload: string) {
  return createHmac("sha256", sessionSecret()).update(payload).digest("hex");
}

export function createSessionValue() {
  const expires = Date.now() + MAX_AGE_SEC * 1000;
  const nonce = randomBytes(16).toString("hex");
  const payload = `${expires}.${nonce}`;
  return `${payload}.${sign(payload)}`;
}

export function sessionValid(value: string | undefined) {
  if (!value || !sessionSecret()) return false;
  const parts = value.split(".");
  if (parts.length !== 3) return false;
  const [expires, nonce, signature] = parts;
  const payload = `${expires}.${nonce}`;
  const expected = sign(payload);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  return Number(expires) > Date.now();
}

export async function hasAdminSession() {
  const jar = await cookies();
  return sessionValid(jar.get(COOKIE)?.value);
}

export function sessionCookie(value: string) {
  return {
    name: COOKIE,
    value,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: MAX_AGE_SEC,
  };
}

export function clearedSessionCookie() {
  return { ...sessionCookie(""), maxAge: 0 };
}

export function slugMatches(slug: string) {
  const expected = adminSlug();
  if (!expected || slug.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(slug), Buffer.from(expected));
}

/**
 * Stateless HMAC-signed session cookie.
 *
 * Uses the Web Crypto API (not Node `crypto`) so it runs inside the
 * Next.js middleware (Edge runtime) as well as in Node API routes.
 *
 * Token format: `<payloadB64>.<signatureB64>`
 * Payload:      `{ "iat": <unix>, "nonce": "<hex>" }`
 */

const TOKEN_TTL_SECONDS = 60 * 60 * 24 * 30; // 30 days

export const SESSION_COOKIE = 'fps_session';
export const SESSION_TTL_SECONDS = TOKEN_TTL_SECONDS;

function secret(): string {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 16) {
    throw new Error('SESSION_SECRET must be set (≥16 chars)');
  }
  return s;
}

function b64url(bytes: Uint8Array): string {
  let s = '';
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  return btoa(s).replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
}

function b64urlDecode(s: string): Uint8Array {
  s = s.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  const bin = atob(s);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

async function hmacKey(): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret()),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

function randomHex(bytes: number): string {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
}

export async function signSession(): Promise<string> {
  const payload = JSON.stringify({
    iat: Math.floor(Date.now() / 1000),
    nonce: randomHex(8),
  });
  const payloadB64 = b64url(new TextEncoder().encode(payload));
  const key = await hmacKey();
  const sig = new Uint8Array(
    await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payloadB64))
  );
  return `${payloadB64}.${b64url(sig)}`;
}

export async function verifySession(
  token: string | undefined | null
): Promise<boolean> {
  if (!token) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payloadB64, sigB64] = parts;

  try {
    const key = await hmacKey();
    const ok = await crypto.subtle.verify(
      'HMAC',
      key,
      b64urlDecode(sigB64),
      new TextEncoder().encode(payloadB64)
    );
    if (!ok) return false;

    const payload = JSON.parse(
      new TextDecoder().decode(b64urlDecode(payloadB64))
    ) as { iat: number };
    const now = Math.floor(Date.now() / 1000);
    if (now - payload.iat > TOKEN_TTL_SECONDS) return false;
    return true;
  } catch {
    return false;
  }
}

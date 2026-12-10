/**
 * Web Crypto UUID v4/v7, NanoID, SHA/HMAC hashes, RFC 6238 TOTP, JWT signing, and PEM/JWK key pairs.
 */
import { decodeBase32 } from './devFormats';

export function generateUuidV4(): string {
  if (crypto.randomUUID) return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

export function generateUuidV7(): string {
  const b = crypto.getRandomValues(new Uint8Array(16));
  const ms = BigInt(Date.now());
  b[0] = Number((ms >> 40n) & 0xffn);
  b[1] = Number((ms >> 32n) & 0xffn);
  b[2] = Number((ms >> 24n) & 0xffn);
  b[3] = Number((ms >> 16n) & 0xffn);
  b[4] = Number((ms >> 8n) & 0xffn);
  b[5] = Number(ms & 0xffn);
  b[6] = (b[6] & 0x0f) | 0x70;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

export function generateNanoId(size = 21, alphabet = 'useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict'): string {
  if (!alphabet.length) return '';
  const bytes = crypto.getRandomValues(new Uint8Array(size));
  return Array.from(bytes, (b) => alphabet[b % alphabet.length]).join('');
}

export async function digestBytes(bytes: Uint8Array, alg: 'SHA-1' | 'SHA-256' | 'SHA-384' | 'SHA-512'): Promise<string> {
  const buf = await crypto.subtle.digest(alg, new Uint8Array(bytes));
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
}

export async function hmacBytes(bytes: Uint8Array, secret: string, alg: 'SHA-1' | 'SHA-256' | 'SHA-384' | 'SHA-512'): Promise<string> {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: alg }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, new Uint8Array(bytes));
  return Array.from(new Uint8Array(sig), (b) => b.toString(16).padStart(2, '0')).join('');
}

export async function generateTotpCode(secretBase32: string, stepSec = 30, digits = 6): Promise<{ code: string; remaining: number }> {
  const keyBytes = decodeBase32(secretBase32);
  if (!keyBytes.length) throw new Error('Invalid Base32 TOTP secret.');
  const nowSec = Math.floor(Date.now() / 1000);
  const counter = Math.floor(nowSec / stepSec);
  const remaining = stepSec - (nowSec % stepSec);

  const counterBuf = new ArrayBuffer(8);
  const view = new DataView(counterBuf);
  view.setUint32(4, counter, false);

  const key = await crypto.subtle.importKey('raw', new Uint8Array(keyBytes), { name: 'HMAC', hash: 'SHA-1' }, false, ['sign']);
  const hmac = new Uint8Array(await crypto.subtle.sign('HMAC', key, counterBuf));
  const offset = hmac[hmac.length - 1] & 0x0f;
  const binCode =
    ((hmac[offset] & 0x7f) << 24) |
    ((hmac[offset + 1] & 0xff) << 16) |
    ((hmac[offset + 2] & 0xff) << 8) |
    (hmac[offset + 3] & 0xff);

  const mod = Math.pow(10, digits);
  return { code: String(binCode % mod).padStart(digits, '0'), remaining };
}

function bytesToB64(bytes: Uint8Array): string {
  let bin = '';
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin);
}

function b64Url(bytes: Uint8Array): string {
  return bytesToB64(bytes).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

export async function signHsJwt(payloadJson: string, secret: string, alg: 'HS256' | 'HS384' | 'HS512'): Promise<string> {
  const hashMap = { HS256: 'SHA-256', HS384: 'SHA-384', HS512: 'SHA-512' } as const;
  const enc = new TextEncoder();
  const hdr = b64Url(enc.encode(JSON.stringify({ alg, typ: 'JWT' })));
  const pay = b64Url(enc.encode(JSON.stringify(JSON.parse(payloadJson))));
  const signingInput = `${hdr}.${pay}`;
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: hashMap[alg] }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(signingInput));
  return `${signingInput}.${b64Url(new Uint8Array(sig))}`;
}

function wrapPem(b64: string, label: string): string {
  const lines = b64.match(/.{1,64}/g) || [b64];
  return `-----BEGIN ${label}-----\n${lines.join('\n')}\n-----END ${label}-----`;
}

export async function generateAsymmetricKeyPair(
  kind: 'RSA-2048' | 'RSA-4096' | 'ECDSA-P256' | 'Ed25519'
): Promise<{ publicPem: string; privatePem: string; publicJwk: string }> {
  let pair: CryptoKeyPair;
  if (kind === 'RSA-2048' || kind === 'RSA-4096') {
    pair = (await crypto.subtle.generateKey(
      {
        name: 'RSASSA-PKCS1-v1_5',
        modulusLength: kind === 'RSA-4096' ? 4096 : 2048,
        publicExponent: new Uint8Array([1, 0, 1]),
        hash: 'SHA-256'
      },
      true,
      ['sign', 'verify']
    )) as CryptoKeyPair;
  } else if (kind === 'ECDSA-P256') {
    pair = (await crypto.subtle.generateKey(
      { name: 'ECDSA', namedCurve: 'P-256' },
      true,
      ['sign', 'verify']
    )) as CryptoKeyPair;
  } else {
    pair = (await crypto.subtle.generateKey({ name: 'Ed25519' }, true, ['sign', 'verify'])) as CryptoKeyPair;
  }

  const spki = new Uint8Array(await crypto.subtle.exportKey('spki', pair.publicKey));
  const pkcs8 = new Uint8Array(await crypto.subtle.exportKey('pkcs8', pair.privateKey));
  const jwk = await crypto.subtle.exportKey('jwk', pair.publicKey);

  return {
    publicPem: wrapPem(bytesToB64(spki), 'PUBLIC KEY'),
    privatePem: wrapPem(bytesToB64(pkcs8), 'PRIVATE KEY'),
    publicJwk: JSON.stringify(jwk, null, 2)
  };
}

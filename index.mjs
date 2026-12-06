import crypto from 'node:crypto';
export function octThumbprint(k) {
  const canon = JSON.stringify({ k, kty: 'oct' });
  return crypto.createHash('sha256').update(canon).digest('base64url');
}

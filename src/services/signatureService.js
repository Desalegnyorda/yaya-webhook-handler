import crypto from 'crypto';
import config from '../../config/index.js';

/**
 * Build signed payload by concatenating all values in insertion order.
 */
export function buildSignedPayload(obj) {
  const parts = [];
  
  function visit(value) {
    if (value === null || value === undefined) return;
    
    if (Array.isArray(value)) {
      for (const item of value) visit(item);
      return;
    }
    
    if (typeof value === 'object') {
      // Sort keys to ensure consistent order (Yaya requirement)
      const sortedKeys = Object.keys(value).sort();
      for (const key of sortedKeys) {
        visit(value[key]);
      }
      return;
    }
    
    parts.push(String(value));
  }
  
  visit(obj);
  return Buffer.from(parts.join(''), 'utf8');
}

/**
 * Verify signature: HMAC-SHA256 hex digest vs header.
 */
export function verifySignature(payload, headerSignature, secret = config.webhookSecret) {
  if (!secret) throw new Error('Webhook secret not configured');
  
  const data = buildSignedPayload(payload);
  const expected = crypto.createHmac('sha256', secret).update(data).digest('hex');

  // Use timing-safe comparison to prevent timing attacks
  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(String(headerSignature), 'utf8');
  
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

/**
 * Generate signature (for local testing)
 */
export function generateSignature(payload, secret = config.webhookSecret) {
  const data = buildSignedPayload(payload);
  return crypto.createHmac('sha256', secret).update(data).digest('hex');
}
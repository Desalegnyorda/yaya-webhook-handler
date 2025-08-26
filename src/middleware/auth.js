import config from '../../config/index.js';
import { verifySignature } from '../services/signatureService.js';
import { isReplay, isProcessed } from '../services/replayService.js';

/**
 * Verify Yaya-Signature header
 */
export async function verifyWebhookSignature(req, res, next) {
  try {
    const signature = req.headers['yaya-signature'];
    
    if (!signature) {
      return res.status(401).json({ error: 'Missing Yaya-Signature header' });
    }
    
    // Verify signature
    const isValid = verifySignature(req.body, signature);
    
    if (!isValid) {
      return res.status(401).json({ error: 'Invalid signature' });
    }
    
    // Check for replay attacks using timestamp from payload
    if (req.body.timestamp && isReplay(req.body.timestamp)) {
      return res.status(400).json({ error: 'Replay attack detected' });
    }
    
    // Check if event was already processed (idempotency)
    if (req.body.id && await isProcessed(req.body.id)) {
      return res.status(409).json({ error: 'Event already processed' });
    }
    
    next();
  } catch (error) {
    console.error('Signature verification error:', error);
    return res.status(500).json({ error: 'Internal server error during signature verification' });
  }
}

/**
 * Validate IP whitelist if configured
 */
export function validateIpAddress(req, res, next) {
  if (config.allowedIps.length > 0) {
    const clientIp = req.ip || req.connection.remoteAddress;
    
    if (!config.allowedIps.includes(clientIp)) {
      return res.status(403).json({ error: 'IP address not allowed' });
    }
  }
  
  next();
}
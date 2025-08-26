import config from '../../config/index.js';
import { WebhookEvent } from '../models/WebhookEvent.js';

/**
 * Check if event is a replay based on timestamp
 */
export function isReplay(timestamp, toleranceSeconds = config.replayTolerance) {
  const now = Math.floor(Date.now() / 1000);
  if (!Number.isFinite(timestamp)) return true;
  
  return Math.abs(now - Number(timestamp)) > Number(toleranceSeconds);
}

/**
 * Check if event was already processed (idempotency)
 */
export async function isProcessed(eventId) {
  return await WebhookEvent.exists(eventId);
}

/**
 * Mark event as processed
 */
export async function markProcessed(eventData, signature) {
  const { id, ...payload } = eventData;
  
  await WebhookEvent.create({
    id,
    event_type: 'transaction.completed',
    payload,
    signature
  });
}
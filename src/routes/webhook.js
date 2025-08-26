import express from 'express';
import {
  handleWebhook,
  getTransactions,
  getTransaction
} from '../controllers/webhookController.js';
import {
  verifyWebhookSignature,
  validateIpAddress
} from '../middleware/auth.js';
import { validateWebhookPayload } from '../middleware/validation.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = express.Router();

// Webhook endpoint - NO asyncHandler for handleWebhook!
router.post(
  '/',
  validateIpAddress,
  validateWebhookPayload,
  verifyWebhookSignature,
  handleWebhook  // No asyncHandler here!
);

// Admin endpoints for viewing transactions
router.get('/transactions', asyncHandler(getTransactions));
router.get('/transactions/:id', asyncHandler(getTransaction));

export default router;
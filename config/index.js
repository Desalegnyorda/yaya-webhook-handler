import dotenv from 'dotenv';

dotenv.config();

export default {
  port: process.env.PORT || 5000,
  webhookSecret: process.env.WEBHOOK_SECRET || 'default-secret-change-in-production',
  replayTolerance: Number(process.env.REPLAY_TOLERANCE_SECONDS || 300),
  allowedIps: (process.env.ALLOWED_IPS || '').split(',').map(s => s.trim()).filter(Boolean),
  nodeEnv: process.env.NODE_ENV || 'development',
  database: {
    filename: process.env.DATABASE_FILE || './database/webhooks.db'
  }
};
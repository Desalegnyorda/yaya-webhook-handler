import { generateSignature } from '../src/services/signatureService.js';
import config from '../config/index.js';

// Get CURRENT timestamp (now)
const currentTimestamp = Math.floor(Date.now() / 1000);

// Sample payload with CURRENT timestamp (not 2023)
const samplePayload = {
  id: "test-transaction-" + currentTimestamp,
  amount: 100,
  currency: "ETB",
  created_at_time: currentTimestamp - 120, // 2 minutes ago
  timestamp: currentTimestamp, // current time (NOW)
  cause: "Testing",
  full_name: "Abebe Kebede",
  account_name: "abebekebede1",
  invoice_url: "https://yayawallet.com/en/invoice/xxxx"
};

// Generate signature
const signature = generateSignature(samplePayload, config.webhookSecret);

console.log('📋 Sample payload (CURRENT timestamp):');
console.log(JSON.stringify(samplePayload, null, 2));
console.log('\n🔐 Generated signature:');
console.log(signature);
console.log('\n🧪 CURL command for testing:');
console.log(`curl -X POST http://localhost:5000/webhook -H "Content-Type: application/json" -H "Yaya-Signature: ${signature}" -d '${JSON.stringify(samplePayload)}'`);
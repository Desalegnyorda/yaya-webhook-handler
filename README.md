# Yaya Wallet Webhook Handler

A production-ready webhook endpoint for processing YaYa Wallet transaction notifications with enterprise-grade security and reliability.

##  Features Implemented

### Security & Compliance
- **HMAC-SHA256 Signature Verification** - Validates `Yaya-Signature` headers per YaYa documentation
- **Replay Attack Protection** - 300-second timestamp tolerance window
- **Idempotency Guarantee** - Prevents duplicate transaction processing
- **Immediate HTTP 200 Response** - Returns success before processing (as required)
- **IP Allowlisting** - Configurable IP-based access control

### Architecture
- **Clean Architecture** - Separation of concerns (Controllers, Services, Models)
- **Database Persistence** - SQLite storage with automatic schema creation
- **Async Processing** - Non-blocking operation handling
- **Input Validation** - Joi schema validation for payload integrity

## 📦 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
# Clone and setup
git clone <your-repo-url>
cd yaya-webhook-handler

# Install dependencies
npm install

# Configure environment
cp .env.example .env
```

### Configuration
Edit `.env` file:
```env
PORT=5000
WEBHOOK_SECRET=your-super-secret-key-here
REPLAY_TOLERANCE_SECONDS=300
ALLOWED_IPS=127.0.0.1,::1
NODE_ENV=development
DATABASE_FILE=./database/webhooks.db
```

### Running the Server
```bash
# Production mode
npm start

# Development mode with auto-reload
npm run dev
```

## 🧪 Testing the Implementation

### 1. Generate Test Signature
```bash
npm run sign
```

### 2. Test Webhook Endpoint
Use the generated curl command from previous step, or manually:
```bash
curl -X POST http://localhost:5000/webhook \
  -H "Content-Type: application/json" \
  -H "Yaya-Signature: generated_signature_here" \
  -d '{
    "id": "test-transaction-001",
    "amount": 100,
    "currency": "ETB",
    "created_at_time": 1673381836,
    "timestamp": 1701272333,
    "cause": "Test Payment",
    "full_name": "Test Customer",
    "account_name": "testcustomer1",
    "invoice_url": "https://yayawallet.com/invoice/test123"
  }'
```

### 3. Verify Transactions
```bash
curl http://localhost:5000/webhook/transactions
```

## 🏗️ API Endpoints

- `POST /webhook` - Main webhook endpoint for YaYa Wallet notifications
- `GET /health` - Health check endpoint
- `GET /webhook/transactions` - View processed transactions (development)

## 🔐 Security Implementation

### Signature Verification
- Uses HMAC-SHA256 with shared secret key
- Concatenates payload values in insertion order
- Timing-safe comparison to prevent side-channel attacks

### Replay Protection
- Validates request timestamps within configured tolerance
- Prevents processing of stale requests

### Idempotency
- Tracks processed event IDs in database
- Prevents duplicate transaction processing

## 🛠️ Development

### Available Scripts
```bash
npm start          # Start production server
npm run dev        # Start development server with watch mode
npm run sign       # Generate test signature
```

## 🚀 Production Deployment

### Recommendations
1. **Use Environment Secrets** - Never hardcode secrets
2. **Enable HTTPS** - Use SSL/TLS encryption
3. **Configure Monitoring** - Implement logging and alerts
4. **Set Up Backups** - Regular database backups

---

This implementation fully complies with YaYa Wallet's webhook documentation requirements and provides a robust, secure foundation for production transaction processing.

## 📧 Support

For issues with webhook integration, verify:
1. Signature secret matches YaYa Wallet configuration
2. Timestamps are within tolerance window
3. Payload format matches expected schema

## 📊 Success Indicators
- ✅ Database tables created successfully
- ✅ Server running on specified port
- ✅ Webhook endpoint accepting requests
- ✅ Signature verification working
- ✅ Transaction persistence confirmed
- ✅ Error handling implemented

---

**Ready for production deployment and integration with YaYa Wallet payment systems.**

**License: MIT** © **desalegnyorda**
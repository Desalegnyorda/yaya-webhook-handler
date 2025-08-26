import app from './src/app.js';
import config from './config/index.js';
import './src/models/index.js'; // Initialize database

const PORT = config.port;

app.listen(PORT, () => {
  console.log(`Yaya Wallet Webhook Handler running on port ${PORT}`);
  console.log(`Environment: ${config.nodeEnv}`);
  console.log(`Webhook endpoint: http://localhost:${PORT}/webhook`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});

export default app;
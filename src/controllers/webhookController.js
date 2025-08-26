import { asyncHandler } from '../middleware/errorHandler.js';
import { saveTransaction, getTransactions as fetchTransactions, getTransactionById } from '../services/transactionService.js';

/**
 * Handle webhook - return 200 immediately, then process asynchronously
 */
export const handleWebhook = async (req, res) => {
  const payload = req.body;

  // Immediately respond with 200 as required by Yaya
  res.status(200).json({ message: 'Webhook received' });

  // Process the webhook asynchronously
  try {
    console.log('🔄 Processing webhook:', payload.id);
    await saveTransaction(payload);
    console.log('✅ Webhook processed successfully:', payload.id);
  } catch (error) {
    console.error('❌ Error processing webhook:', error.message);
  }
};

/**
 * Get all transactions
 */
export const getTransactions = asyncHandler(async (req, res) => {
  const transactions = await fetchTransactions();
  res.json({
    count: transactions ? transactions.length : 0,
    transactions: transactions || []
  });
});

/**
 * Get transaction by ID
 */
export const getTransaction = asyncHandler(async (req, res) => {
  const transaction = await getTransactionById(req.params.id);
  if (!transaction) {
    return res.status(404).json({ error: 'Transaction not found' });
  }
  res.json(transaction);
});
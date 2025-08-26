import { Transaction } from '../models/Transaction.js';

/**
 * Save transaction to database
 */
export async function saveTransaction(transactionData) {
  try {
    const transactionId = await Transaction.create(transactionData);
    
    setTimeout(async () => {
      try {
        await Transaction.updateStatus(transactionData.id, 'processed');
        console.log(`✅ Transaction ${transactionData.id} processed successfully`);
      } catch (error) {
        console.error(`❌ Error processing transaction ${transactionData.id}:`, error);
      }
    }, 1000);
    
    return transactionId;
  } catch (error) {
    console.error('❌ Error saving transaction:', error);
    throw error;
  }
}

/**
 * Get all transactions
 */
export async function getTransactions(limit = 100) {
  try {
    const transactions = await Transaction.findAll(limit);
    return transactions;
  } catch (error) {
    console.error('❌ Error fetching transactions:', error);
    return [];
  }
}

/**
 * Get transaction by ID
 */
export async function getTransactionById(id) {
  try {
    return await Transaction.findById(id);
  } catch (error) {
    console.error('❌ Error fetching transaction:', error);
    return null;
  }
}
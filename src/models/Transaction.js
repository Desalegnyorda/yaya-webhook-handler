import db from './index.js';

export class Transaction {
  static async create(transactionData) {
    const {
      id,
      amount,
      currency,
      created_at_time,
      timestamp,
      cause,
      full_name,
      account_name,
      invoice_url
    } = transactionData;
    
    return new Promise((resolve, reject) => {
      db.run(
        `INSERT INTO transactions 
         (id, amount, currency, created_at_time, timestamp, cause, full_name, account_name, invoice_url, status) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [id, amount, currency, created_at_time, timestamp, cause, full_name, account_name, invoice_url, 'received'],
        function(err) {
          if (err) {
            console.error('❌ Error saving transaction:', err);
            reject(err);
          } else {
            console.log('✅ Transaction saved:', id);
            resolve(this.lastID);
          }
        }
      );
    });
  }

  static async updateStatus(id, status) {
    return new Promise((resolve, reject) => {
      db.run(
        'UPDATE transactions SET status = ?, processed_at = CURRENT_TIMESTAMP WHERE id = ?',
        [status, id],
        function(err) {
          if (err) reject(err);
          else resolve(this.changes);
        }
      );
    });
  }

  static async findAll(limit = 100) {
    return new Promise((resolve, reject) => {
      db.all(
        'SELECT * FROM transactions ORDER BY created_at DESC LIMIT ?',
        [limit],
        (err, rows) => {
          if (err) {
            console.error('❌ Error fetching transactions:', err);
            reject(err);
          } else {
            resolve(rows || []);
          }
        }
      );
    });
  }

  static async findById(id) {
    return new Promise((resolve, reject) => {
      db.get(
        'SELECT * FROM transactions WHERE id = ?',
        [id],
        (err, row) => {
          if (err) reject(err);
          else resolve(row);
        }
      );
    });
  }
}
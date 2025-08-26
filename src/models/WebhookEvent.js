import db from './index.js';

export class WebhookEvent {
  static async create(eventData) {
    const { id, event_type, payload, signature } = eventData;
    
    return new Promise((resolve, reject) => {
      db.run(
        `INSERT INTO webhook_events (id, event_type, payload, signature) 
         VALUES (?, ?, ?, ?)`,
        [id, event_type, JSON.stringify(payload), signature],
        function(err) {
          if (err) reject(err);
          else resolve(this.lastID);
        }
      );
    });
  }

  static async findById(id) {
    return new Promise((resolve, reject) => {
      db.get(
        'SELECT * FROM webhook_events WHERE id = ?',
        [id],
        (err, row) => {
          if (err) reject(err);
          else resolve(row);
        }
      );
    });
  }

  static async exists(id) {
    const event = await this.findById(id);
    return !!event;
  }
}
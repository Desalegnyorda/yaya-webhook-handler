import Joi from 'joi';

// Joi schema for webhook payload validation (relaxed)
export const webhookSchema = Joi.object({
  id: Joi.string().required(),  // relaxed: no UUID required
  amount: Joi.number().positive().required(),
  currency: Joi.string().length(3).required(),
  created_at_time: Joi.number().integer().positive().required(),
  timestamp: Joi.number().integer().positive().required(),
  cause: Joi.string().optional().allow(''),
  full_name: Joi.string().required(),
  account_name: Joi.string().required(),
  invoice_url: Joi.string().uri().required()
});

/**
 * Validate webhook payload
 */
export function validateWebhookPayload(req, res, next) {
  const { error } = webhookSchema.validate(req.body, { abortEarly: false });

  if (error) {
    return res.status(400).json({
      error: 'Invalid payload',
      details: error.details.map(detail => detail.message)
    });
  }

  next();
}

import { Router } from 'express';
import { findBestProduct } from '../services/productFinderService.js';

export const productRouter = Router();

productRouter.post('/best-match', async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt || prompt.trim().length < 5) {
      return res.status(400).json({ error: 'Please describe the product with at least 5 characters.' });
    }
    const result = await findBestProduct(prompt);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message || 'Unexpected server error' });
  }
});

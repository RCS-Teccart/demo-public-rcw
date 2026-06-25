import { validateProductPrompt } from './safetyFilter.js';
import { extractSearchQuery } from './queryService.js';
import { searchAmazonProducts } from './amazonService.js';
import { rankProducts } from './rankingService.js';

export async function findBestProduct(prompt) {
  validateProductPrompt(prompt);
  const query = await extractSearchQuery(prompt);
  const products = await searchAmazonProducts(query);
  const ranked = rankProducts(prompt + ' ' + query, products);
  return { query, bestProduct: ranked[0] || null, alternatives: ranked.slice(1, 4) };
}

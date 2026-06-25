function scoreProduct(prompt, product) {
  const wanted = new Set(prompt.toLowerCase().split(/\W+/).filter(Boolean));
  const titleWords = new Set(product.title.toLowerCase().split(/\W+/).filter(Boolean));
  let overlap = 0;
  wanted.forEach(w => { if (titleWords.has(w)) overlap += 1; });
  return overlap * 10 + (product.rating || 0);
}

export function rankProducts(prompt, products) {
  return products
    .map(product => ({ ...product, score: scoreProduct(prompt, product) }))
    .sort((a, b) => b.score - a.score);
}

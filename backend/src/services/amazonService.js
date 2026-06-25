const mockProducts = [
  { asin: 'B001', title: 'Noise Cancelling Bluetooth Headphones', price: '$79.99', rating: 4.5, image: 'https://placehold.co/300x300?text=Headphones', url: 'https://www.amazon.ca/s?k=noise+cancelling+bluetooth+headphones' },
  { asin: 'B002', title: 'Ergonomic Laptop Stand Adjustable Aluminum', price: '$34.99', rating: 4.6, image: 'https://placehold.co/300x300?text=Laptop+Stand', url: 'https://www.amazon.ca/s?k=ergonomic+laptop+stand' },
  { asin: 'B003', title: 'Waterproof Travel Backpack with Laptop Pocket', price: '$49.99', rating: 4.4, image: 'https://placehold.co/300x300?text=Backpack', url: 'https://www.amazon.ca/s?k=waterproof+travel+backpack' },
  { asin: 'B004', title: 'Mechanical Keyboard Quiet Brown Switches', price: '$89.99', rating: 4.7, image: 'https://placehold.co/300x300?text=Keyboard', url: 'https://www.amazon.ca/s?k=quiet+mechanical+keyboard' }
];

export async function searchAmazonProducts(keywords) {
  if (process.env.USE_MOCK_AMAZON === 'true') {
    const words = keywords.toLowerCase().split(/\s+/);
    return mockProducts.filter(p => words.some(w => p.title.toLowerCase().includes(w))).slice(0, 10) || mockProducts;
  }

  // TODO: Replace this with Amazon Creators API / PA API SDK call.
  // Do not scrape Amazon pages directly. Use official API credentials.
  throw new Error('Amazon API integration not configured. Set USE_MOCK_AMAZON=true or implement Creators API here.');
}

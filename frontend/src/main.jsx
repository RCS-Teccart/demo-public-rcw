import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import axios from 'axios';
import './style.css';

function ProductCard({ product, title }) {
  if (!product) return null;
  return <div className="card">
    <h2>{title}</h2>
    <img src={product.image} alt={product.title} />
    <h3>{product.title}</h3>
    <p><b>Price:</b> {product.price}</p>
    <p><b>Rating:</b> {product.rating}</p>
    <a href={product.url} target="_blank">Open on Amazon</a>
  </div>;
}

function App() {
  const [prompt, setPrompt] = useState('I want comfortable noise cancelling headphones for studying under 100 dollars');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function search() {
    setLoading(true); setError(''); setResult(null);
    try {
      const res = await axios.post('http://localhost:4000/api/products/best-match', { prompt });
      setResult(res.data);
    } catch (e) {
      setError(e.response?.data?.error || e.message);
    } finally { setLoading(false); }
  }

  return <main>
    <h1>AI Amazon Product Finder</h1>
    <p>Describe what you want. The backend converts your description into search keywords, searches products, then ranks the best fit.</p>
    <textarea value={prompt} onChange={e => setPrompt(e.target.value)} />
    <button onClick={search} disabled={loading}>{loading ? 'Searching...' : 'Find best product'}</button>
    {error && <p className="error">{error}</p>}
    {result && <p className="query">Search query used: <b>{result.query}</b></p>}
    {result && <ProductCard product={result.bestProduct} title="Best match" />}
    {result?.alternatives?.length > 0 && <h2>Alternatives</h2>}
    <section className="grid">{result?.alternatives?.map(p => <ProductCard key={p.asin} product={p} title="" />)}</section>
  </main>;
}

createRoot(document.getElementById('root')).render(<App />);

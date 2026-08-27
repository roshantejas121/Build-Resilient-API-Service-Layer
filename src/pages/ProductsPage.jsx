import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../services/api';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    getProducts()
      .then((data) => active && setProducts(data))
      .catch(() => active && setError('Unable to load products.'))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, []);

  if (loading) return <main className="page"><p className="status">Loading products…</p></main>;
  if (error) return <main className="page"><p className="status error">{error}</p></main>;

  return (
    <main className="page">
      <section className="hero"><p className="eyebrow">THE DEVELOPER TOOLKIT</p><h1>Build faster with tools you trust.</h1><p>Discover APIs, SDKs, templates, and plugins made for modern engineering teams.</p></section>
      <div className="section-heading"><h2>Featured products</h2><span>{products.length} tools</span></div>
      <div className="product-grid">
        {products.map((product) => (
          <Link className="card" to={`/products/${product.id}`} key={product.id}>
            <div className="card-image"><img src={product.image} alt="" /></div>
            <p className="category">{product.category}</p><h3>{product.title}</h3><strong>${product.price.toFixed(2)}</strong>
          </Link>
        ))}
      </div>
    </main>
  );
}

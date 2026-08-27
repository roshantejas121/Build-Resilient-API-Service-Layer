import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { addToCart, getProduct } from '../services/api';

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    let active = true;
    getProduct(id).then((data) => active && setProduct(data)).catch(() => active && setMessage('Unable to load this product.')).finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [id]);

  const handleAdd = async () => {
    if (!product) return;
    await addToCart({ userId: 1, date: new Date().toISOString(), products: [{ productId: product.id, quantity: 1 }] });
    setMessage('Added to cart.');
  };

  if (loading) return <main className="page"><p className="status">Loading product…</p></main>;
  if (!product) return <main className="page"><p className="status error">{message || 'Product not found.'}</p><Link to="/">Back to products</Link></main>;
  return <main className="page detail"><Link className="back" to="/">← Back to products</Link><div className="detail-layout"><div className="detail-image"><img src={product.image} alt={product.title} /></div><div><p className="category">{product.category}</p><h1>{product.title}</h1><p className="detail-price">${product.price.toFixed(2)}</p><p className="description">{product.description}</p><button className="button" onClick={handleAdd}>Add to cart</button>{message && <p className="success">{message}</p>}</div></div></main>;
}

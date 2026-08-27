import { useEffect, useState } from 'react';
import { getCart, deleteCart } from '../services/api';

const initialItems = [{ id: 1, title: 'Loading cart…', price: 0, quantity: 0, image: '' }];

export default function CartPage() {
  const [cart, setCart] = useState(initialItems);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => { let active = true; getCart().then((carts) => { const products = carts[0]?.products || []; const items = products.map((item) => ({ id: item.productId, title: `Product #${item.productId}`, price: 19.99, quantity: item.quantity, image: '' })); if (active) setCart(items); }).catch(() => active && setError('Unable to load your cart.')).finally(() => active && setLoading(false)); return () => { active = false; }; }, []);
  const handleQuantityChange = (id, newQty) => setCart((current) => current.map((item) => item.id === id ? { ...item, quantity: Math.max(1, newQty) } : item));
  const handleRemove = async (id) => { await deleteCart(id); setCart((current) => current.filter((item) => item.id !== id)); };
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  if (loading) return <main className="page"><p className="status">Loading cart…</p></main>;
  if (error) return <main className="page"><p className="status error">{error}</p></main>;
  return <main className="page"><div className="section-heading"><h1>Your cart</h1><span>{cart.length} items</span></div><div className="cart-layout"><section>{cart.map((item) => <article className="cart-item" key={item.id}><div className="cart-thumb">{item.image && <img src={item.image} alt="" />}</div><div className="cart-info"><h3>{item.title}</h3><p>${item.price.toFixed(2)}</p></div><div className="quantity"><button onClick={() => handleQuantityChange(item.id, item.quantity - 1)} aria-label="Decrease quantity">−</button><span>{item.quantity}</span><button onClick={() => handleQuantityChange(item.id, item.quantity + 1)} aria-label="Increase quantity">+</button></div><button className="remove" onClick={() => handleRemove(item.id)}>Remove</button></article>)}</section><aside className="summary"><h2>Summary</h2><div><span>Subtotal</span><strong>${total.toFixed(2)}</strong></div><div><span>Shipping</span><strong>Free</strong></div><hr /><div className="total"><span>Total</span><strong>${total.toFixed(2)}</strong></div><button className="button full">Checkout</button></aside></div></main>;
}

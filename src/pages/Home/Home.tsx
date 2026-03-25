import { useState } from "react";
import ProductCard from "./ProductCard";
import CartItem from "./CartItem";
import "../../styles/home.css";

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
}

interface CartItemType extends Product {
  qty: number;
}

const products: Product[] = [
  { id: 1, name: "Shirt Wash", price: 20, category: "Wash" },
  { id: 2, name: "Pant Wash", price: 25, category: "Wash" },
  { id: 3, name: "Dry Clean Suit", price: 120, category: "Dry Clean" },
  { id: 4, name: "Blanket Wash", price: 200, category: "Heavy" }
];

const categories = ["All", "Wash", "Dry Clean", "Heavy"];

const Home = () => {

  const [cart, setCart] = useState<CartItemType[]>([]);
  const [category, setCategory] = useState("All");

  const addProduct = (product: Product) => {
    const existing = cart.find(c => c.id === product.id);

    if (existing) {
      setCart(cart.map(c =>
        c.id === product.id ? { ...c, qty: c.qty + 1 } : c
      ));
    } else {
      setCart(prev => [...prev, { ...product, qty: 1 }]);
    }
  };

  const increase = (id: number) =>
    setCart(prev => prev.map(c => c.id === id ? { ...c, qty: c.qty + 1 } : c));

  const decrease = (id: number) =>
    setCart(cart
      .map(c => c.id === id ? { ...c, qty: c.qty - 1 } : c)
      .filter(c => c.qty > 0));

  const remove = (id: number) =>
    setCart(cart.filter(c => c.id !== id));

  const filtered =
    category === "All"
      ? products
      : products.filter(p => p.category === category);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="pos-container">

      {/* CATEGORY */}
      <div className="category-panel">

        <h3>Categories</h3>

        {categories.map(cat => (
          <button
            key={cat}
            className={`category-btn ${category === cat ? "active" : ""}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}

      </div>

      {/* PRODUCTS */}

      <div className="products-section">

        <h2>Laundry Services</h2>

        <div className="products-grid">
          {filtered.map(p => (
            <ProductCard
              key={p.id}
              name={p.name}
              price={p.price}
              onClick={() => addProduct(p)}
            />
          ))}
        </div>

      </div>

      {/* CART */}

      <div className="cart-panel">

        <h3>Order Summary</h3>

        <div className="cart-items">

          {cart.map(item => (
            <CartItem
              key={item.id}
              name={item.name}
              qty={item.qty}
              price={item.price}
              increase={() => increase(item.id)}
              decrease={() => decrease(item.id)}
              remove={() => remove(item.id)}
            />
          ))}

        </div>

        <div className="total-section">

          <h2>Total: ₹{total}</h2>

          <button className="checkout-btn">
            Checkout
          </button>

        </div>

      </div>

    </div>
  );
};

export default Home;
"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/products")
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen bg-white">
        <div className="flex flex-col items-center space-y-3">
          <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-primary"></div>
          <h1 className="text-3xl font-bold text-primary">IdealM</h1>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="p-6 bg-white shadow flex justify-between items-center">
        <h1 className="text-2xl font-bold text-primary">IdealM</h1>
        <nav className="space-x-4 text-gray-700 font-medium">
          <a href="#" className="hover:text-primary">Home</a>
          <a href="#" className="hover:text-primary">Shop</a>
          <a href="#" className="hover:text-primary">Contact</a>
        </nav>
      </header>

      <section className="p-10">
        <h2 className="text-3xl font-bold mb-6 text-center text-primary">Shop Our Collection</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map(product => (
            <div key={product.id} className="bg-white rounded-2xl shadow hover:shadow-lg transition">
              <img src={product.image} alt={product.name} className="rounded-t-2xl w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
                <p className="text-primary font-bold">{product.currency}{product.price.toLocaleString()}</p>
                <a
                  href={product.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block mt-3 text-center bg-primary hover:bg-accent text-white py-2 rounded-lg transition"
                >
                  Order Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center p-6 bg-white border-t text-gray-600">
        © {new Date().getFullYear()} IdealM — Powered by Alibaba Affiliate API
      </footer>
    </div>
  );
}

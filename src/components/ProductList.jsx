import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const ProductList = ({ addToCart }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        if (!res.ok) throw new Error("Error al cargar productos");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) return <p>Cargando productos...</p>;
  if (error) return <p className="text-red-600">❌ {error}</p>;

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Productos disponibles</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {products.map((p) => (
          <div key={p.id} className="border rounded-lg bg-white p-4 shadow">
            <Link to={`/product/${p.id}`}>
              <img src={p.image} alt={p.title} className="h-40 mx-auto" />
              <h3 className="font-semibold mt-2">{p.title}</h3>
              <p>${p.price}</p>
            </Link>
            <button
              onClick={() => addToCart(p)}
              className="bg-green-500 text-white px-3 py-1 rounded mt-2 hover:bg-green-600"
            >
              Agregar al carrito
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
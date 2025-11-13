import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const ProductDetail = ({ addToCart }) => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!res.ok) throw new Error("Error al cargar producto");
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <p>Cargando producto...</p>;
  if (error) return <p className="text-red-600">❌ {error}</p>;
  if (!product) return <p>Producto no encontrado</p>;

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded shadow">
      <img src={product.image} alt={product.title} className="h-60 mx-auto" />
      <h2 className="text-xl font-bold mt-4">{product.title}</h2>
      <p className="text-gray-700 my-2">{product.description}</p>
      <p className="font-semibold mb-4">${product.price}</p>
      <button
        onClick={() => addToCart(product)}
        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
      >
        Agregar al carrito
      </button>
      <Link to="/" className="block mt-4 text-blue-600 hover:underline">
        ← Volver a productos
      </Link>
    </div>
  );
}

export default ProductDetail;

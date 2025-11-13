import React from "react";
import { Link } from "react-router-dom";

 
    
const Layout = ({ children, cartCount }) => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
        <h1 className="font-bold text-xl">🛒 Ecommerce</h1>
        <nav className="space-x-4 flex items-center">
          <Link to="/" className="hover:underline">Productos</Link>
          <Link to="/cart" className="relative hover:underline">
            Carrito
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full px-2">
                {cartCount}
              </span>
            )}
          </Link>
        </nav>
      </header>

      <main className="flex-grow p-6">{children}</main>

      <footer className="bg-gray-800 text-white text-center py-3">
        © 2025 - Tu Tienda Online
      </footer>
       </div>
  );
}

export default Layout;

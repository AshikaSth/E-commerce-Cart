import { useState } from "react";
import "./App.css";
import NavBar from "./components/NavBar";
import Item from "./components/Item";
import { useProducts } from "./useProduct";
import CartItem from "./components/CartItem";
function App() {
  const { products, loading, error } = useProducts();
  return (
    <div className="App">
      <NavBar />
      <div className="pt-16">
      {loading && <p className="text-center mt-10">Loading products...</p>}

      {error && (
        <p className="text-center text-red-600 mt-10">
          Failed to load products: {error}
        </p>
      )}

      {!loading && !error && (
        <div className="flex flex-row items-center flex-wrap gap-4 justify-center p-4">
          {products.map((product, index) => (
            <Item key={index} product={product} />
          ))}
        </div>
        )}
        </div>
    </div>
  );
}

export default App;
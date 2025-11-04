import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setFiltered(data);
      });
  }, []);

  const filterByCategory = (category) => {
    if (category === "all") setFiltered(products);
    else setFiltered(products.filter((p) => p.category === category));
  };

  return (
    <div className="home">
      <div className="filters">
        <button onClick={() => filterByCategory("all")}>All</button>
        <button onClick={() => filterByCategory("men's clothing")}>Men</button>
        <button onClick={() => filterByCategory("women's clothing")}>Women</button>
        <button onClick={() => filterByCategory("electronics")}>Electronics</button>
        <button onClick={() => filterByCategory("jewelery")}>Jewelry</button>
      </div>

      <div className="grid">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Home;

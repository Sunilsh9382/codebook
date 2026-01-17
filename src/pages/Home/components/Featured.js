import { useEffect, useState } from "react";
import { ProductCard } from "../../../components/Other/ProductCard";

export const Featured = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function fetchProducts() {
      const response = await fetch("http://localhost:8080/featured_products");
      const data = await response.json();
      setProducts(data);
    }
    fetchProducts();
  }, []);
  return (
    <section className="my-10 text-center dark:text-slate-100">
      <h1 className="text-2xl font-bold mb-5 underline underline-offset-8">
        Featured eBooks
      </h1>
      <div className="flex flex-wrap justify-center gap-6 lg:flex-row">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

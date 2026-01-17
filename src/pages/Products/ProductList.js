import { useEffect, useState } from "react";
import { ProductCard } from "../../components/Other/ProductCard";
import { FilterBar } from "./components/FilterBar";
import { useSearchParams } from "react-router-dom";
import { useFilter } from "../../context/FilterContext";

export const ProductList = () => {
  const [show, setShow] = useState(false);
  const [searchParams] = useSearchParams();
  const { productList, initializeProductList } = useFilter();

  const search = searchParams.get("name") || "";

  useEffect(() => {
    async function fetchProducts() {
      const response = await fetch("http://localhost:8080/products");
      const data = await response.json();
      initializeProductList(data);
    }
    fetchProducts();
  }, []);

  const searchedProducts = productList.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main>
      <section className="my-5 relative">
        {show && (
          <div className="absolute right-0 top-14 z-50">
            <FilterBar setShow={setShow} />
          </div>
        )}

        <div className="flex justify-between items-start">
          <span className="text-2xl font-semibold dark:text-slate-100 mb-5">
            All Books ({searchedProducts.length})
          </span>

          <button
            onClick={() => setShow(prev => !prev)}
            className="px-2 py-2 border rounded-lg"
          >
            <i className="bi bi-three-dots-vertical text-2xl"></i>
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {searchedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
};

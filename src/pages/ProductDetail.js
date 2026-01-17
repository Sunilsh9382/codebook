import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
export const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    async function fetchProduct() {
      const response = await fetch(`http://localhost:8080/products/${id}`);
      const data = await response.json();
      setProduct(data);
    }
    fetchProduct();
  }, [id]);

  if (!product) return <p>Loading...</p>;

  const { name, overview, price, rating, best_seller, poster, in_stock, size ,long_description } =
    product;

  return (
    <main>
      <section>
        <div className="text-center p-8 dark:text-slate-200">
          <h1 className="text-3xl font-semibold mb-2">{name}</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            {overview}
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-start max-w-6xl mx-auto px-6">
          <img
            className="w-full md:w-1/2 rounded-xl object-cover"
            src={poster}
            alt={name}
          />
          <div className="md:w-1/2 flex flex-col gap-2">
            <p className="text-2xl font-semibold text-gray-900 dark:text-white">
              $ {price}
            </p>
            <div className="flex items-center space-x-1 rtl:space-x-reverse">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`bi bi-star w-5 h-5 ${
                  i < rating
                    ? "text-yellow-400 fill-yellow-400"
                    : "text-gray-300 fill-gray-300"
                }`}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z" />
              </svg>
            ))}
          </div>
            <div className="flex gap-2">
                              {best_seller && (
                <span className="px-5 py-1 text-sm font-semibold text-yellow-500 bg-yellow-100 rounded-md">
                  BESTSELLER
                </span>
              )}
              {in_stock && (
                <span className="px-5 py-1 text-sm font-semibold text-green-500 bg-green-50 rounded-md">
                  INSTOCK
                </span>
              )}

              <span className="px-3 py-1 text-sm font-semibold text-blue-600 bg-blue-100 rounded-md">
                {size} MB
              </span>
            </div>

            <button className="w-fit px-4 py-2 text-lg bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
              Add to cart +
            </button>
            <span className="dark:text-slate-200">
                {long_description}
            </span>
          </div>
        </div>
      </section>
    </main>
  );
};

import { Link } from "react-router-dom";
export const ProductCard = ({ product }) => {
  if (!product) return null;
  const { id, name, overview, price, rating, best_seller, poster } = product;
  return (
    <div className="w-full max-w-sm bg-neutral-primary-soft dark:bg-neutral-900 p-6 border border-default dark:border-neutral-700 rounded-lg shadow-xs">
      <Link to={`/products/${id}`}>
        <div className="relative">
          {best_seller && (
            <span className="absolute top-4 left-2 px-2 bg-orange-500 bg-opacity-90 text-white rounded">
              Best Seller
            </span>
          )}

          <img
            className="rounded-lg mb-6 w-full h-64 object-cover"
            alt="productimage"
            src={poster}
          />
        </div>
      </Link>

      <Link to= {`/products/${id}`}>
        <h5 className="text-xl text-heading dark:text-neutral-100 font-semibold tracking-tight">
          {name}
        </h5>
      </Link>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        {overview}
      </p>
      <div>
        <div className="flex items-center space-x-3 mb-6">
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
        </div>
        <div className="flex items-center justify-between mt-6">
          <span className="text-3xl font-extrabold text-heading dark:text-neutral-100">
            ${price}
          </span>
          <button
            type="button"
            className="inline-flex items-center text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800 box-border border border-transparent focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-800 shadow-xs font-medium leading-5 rounded-[5px] text-sm px-3 py-2 focus:outline-none"
          >
            <svg
              className="w-4 h-4 me-1.5"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5 4h1.5L9 16m0 0h8m-8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm-8.5-3h9.25L19 7H7.312"
              />
            </svg>
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
};

import { useFilter } from "../../../context/FilterContext";

export const FilterBar = ({ setShow }) => {
  const { state, dispatch } = useFilter();

  return (
    <div className="w-80 bg-white border rounded-lg shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800">FILTERS</h2>
        <button
          onClick={() => setShow(false)}
          className="text-gray-400 hover:text-gray-600 text-xl leading-none"
        >
          &times;
        </button>
      </div>

      <hr className="mb-4" />

      <div className="mb-6">
        <h3 className="font-semibold text-gray-800 mb-3">Sort by</h3>
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-gray-700">
            <input 
              onChange={() => dispatch({ type: "SORT_BY", payload: { sortBy: "LOW_TO_HIGH" } })}
              checked={state.sortBy === "LOW_TO_HIGH"}
              type="radio" 
              name="sort" 
              className="accent-blue-600" 
            />
            Price - Low to High
          </label>
          <label className="flex items-center gap-2 text-gray-700">
            <input 
              onChange={() => dispatch({ type: "SORT_BY", payload: { sortBy: "HIGH_TO_LOW" } })}
              checked={state.sortBy === "HIGH_TO_LOW"}
              type="radio" 
              name="sort" 
              className="accent-blue-600" 
            />
            Price - High to Low
          </label>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="font-semibold text-gray-800 mb-3">Rating</h3>
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-gray-700">
            <input 
              onChange={() => dispatch({ type: "RATINGS", payload: { ratings: "4STARS_AND_ABOVE" } })}
              checked={state.ratings === "4STARS_AND_ABOVE"}
              type="radio" 
              name="rating" 
              className="accent-blue-600" 
            />
            4 Stars & Above
          </label>
          <label className="flex items-center gap-2 text-gray-700">
            <input 
              onChange={() => dispatch({ type: "RATINGS", payload: { ratings: "3STARS_AND_ABOVE" } })}
              checked={state.ratings === "3STARS_AND_ABOVE"}
              type="radio" 
              name="rating" 
              className="accent-blue-600" 
            />
            3 Stars & Above
          </label>
          <label className="flex items-center gap-2 text-gray-700">
            <input 
              onChange={() => dispatch({ type: "RATINGS", payload: { ratings: "2STARS_AND_ABOVE" } })}
              checked={state.ratings === "2STARS_AND_ABOVE"}
              type="radio" 
              name="rating" 
              className="accent-blue-600" 
            />
            2 Stars & Above
          </label>
          <label className="flex items-center gap-2 text-gray-700">
            <input 
              onChange={() => dispatch({ type: "RATINGS", payload: { ratings: "1STARS_AND_ABOVE" } })}
              checked={state.ratings === "1STARS_AND_ABOVE"}
              type="radio" 
              name="rating" 
              className="accent-blue-600" 
            />
            1 Stars & Above
          </label>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="font-semibold text-gray-800 mb-3">Other Filters</h3>
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-gray-700">
            <input 
              onChange={() => dispatch({ type: "BEST_SELLER_ONLY", payload: { bestSellerOnly: !state.bestSellerOnly } })}
              checked={state.bestSellerOnly}
              type="checkbox" 
              className="accent-blue-600" 
            />
            Best Seller Only
          </label>
          <label className="flex items-center gap-2 text-gray-700">
            <input 
              onChange={() => dispatch({ type: "ONLY_IN_STOCK", payload: { inStock: !state.inStock } })}
              checked={state.inStock}
              type="checkbox" 
              className="accent-blue-600" 
            />
            INSTOCK Only
          </label>
        </div>
      </div>

      <button 
        onClick={() => dispatch({ type: "CLEAR_FILTER", payload: {} })}
        className="w-full border border-gray-300 rounded-lg py-2 text-gray-700 font-medium hover:bg-gray-100 transition"
      >
        Clear Filter
      </button>
    </div>
  );
};

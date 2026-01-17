import { createContext, useContext, useReducer } from "react";
import { FilterReducers } from "../reducers/FilterReducers";

const filterInitialState = {
  productList: [],
  onlyInStock: false,
  bestSellerOnly: false,
  sortBy: null,
  ratings: null
};

const FilterContext = createContext(filterInitialState);

export const FilterProvider = ({ children }) => {
  const [state, dispatch] = useReducer(FilterReducers, filterInitialState);

  function initializeProductList(products) {
    dispatch({
      type: "PRODUCT_LIST",
      payload: {
        products:products
      }
    });
  }
  
  function inStock(products) {
    return state.onlyInStock===true?products.filter(product => product.inStock===true):products;
  }

  function sort(products){
    if(state.sortBy==="LOW_TO_HIGH"){
        return [...products].sort((a,b)=>a.price - b.price);
    }
    if(state.sortBy==="HIGH_TO_LOW"){
        return [...products].sort((a,b)=>b.price - a.price);
    }
    return products;
  }

  function bestsellerFilter(products) {
    if (state.bestSellerOnly) {
      return products.filter((product) => product.isBestSeller === true);
    }
    return products;
  }

  function ratingFilter(products) {
    if(state.ratings==="4STARS_AND_ABOVE"){
      return products.filter((product) => product.rating >= 4);
    }
    if(state.ratings==="3STARS_AND_ABOVE"){
      return products.filter((product) => product.rating >= 3 && product.rating < 4);
    }
    if(state.ratings==="2STARS_AND_ABOVE"){
      return products.filter((product) => product.rating >= 2 && product.rating < 3);
    }
    if(state.ratings==="1STARS_AND_ABOVE"){
      return products.filter((product) => product.rating >= 1 && product.rating < 2);
    }
    return products;
  }

  const filteredProducts = () => {
    let updatedList = state.productList;
    if (state.onlyInStock) {
        updatedList = inStock(updatedList);

    }
    if (state.bestSellerOnly) {
        updatedList = bestsellerFilter(updatedList);
    }
    if (state.ratings) {
        updatedList = ratingFilter(updatedList);
    }
    if (state.sortBy) {
        updatedList = sort(updatedList);
    }
    return updatedList;
    };

  const value = {
    productList: filteredProducts(),
    onlyInStock: state.onlyInStock,
    bestSellerOnly: state.bestSellerOnly,
    sortBy: state.sortBy,
    ratings: state.ratings,
    dispatch,
    initializeProductList,
    state,
   
  };

  return (
    <FilterContext.Provider value={value}>
      {children}
    </FilterContext.Provider>
  );
};

export const useFilter = () => {
  return useContext(FilterContext);
};

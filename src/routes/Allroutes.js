import {Route, Routes} from "react-router-dom";
import { HomePage,ProductList } from '../pages';
import { ProductDetail } from "../pages/ProductDetail";
//import { ProductList } from "../pages/Products/ProductList";
const Allroutes = () => {
  return (
    <>
    <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/products" element={<ProductList/>}/>
        <Route path="/products/:id" element={<ProductDetail/>}/>
    </Routes>
      
    </>
  )
}

export default Allroutes
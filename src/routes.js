import About from "./Pages/About/About";
import Home from "./Pages/Home/Home";
import ProductDetails from "./Pages/ProductDetails/ProductDetails";

let routes = [
    { path: "/", element: <Home /> },
    { path: "/about", element: <About /> },
    { path: "/product-details", element: <ProductDetails /> },
]

export default routes
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import Header from "./Components/header"
import { CartProvider } from "./context/cartcontext"
import Products from "./pages/product"
import Cart from "./pages/cart"
import { ToastContainer } from "react-toastify"
import Footer from "./Components/footer"
import Home from "./pages/home"

const App = () =>{
  return(
    <CartProvider>
      <BrowserRouter>
      <Header/>
        <Routes>
          <Route path="/" element={<Navigate to="/home"/>} />
          <Route path="/home" element={<Home/>}/>
          <Route path="/products" element={<Products/>} />
          <Route path="/cart" element={<Cart/>} />
        </Routes>
        <ToastContainer/>
        <Footer/>
      </BrowserRouter>
    </CartProvider>
  )
}
export default App
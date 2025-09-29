import { HelpCircle, HelpCircleIcon, HelpingHand, LucideHelpCircle, Menu, ShoppingCart, User,} from "lucide-react"
import { Link } from "react-router-dom"
import { useCart } from "../context/cartcontext";
import { useState } from "react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cart } = useCart();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="border-b">
     
      <div className="bg-[#F68B1E] text-white py-2 px-4 flex justify-between items-center">
        
        <div className="flex items-center space-x-3">
         
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Menu size={28} />
          </button>
         
        <Link to="/home">
          <h1 className="text-xl font-bold">SHOPORIA</h1>
        </Link> 
        </div>

       
        <div className="hidden md:flex items-center space-x-6">
          <Link className="hover:underline flex items-center"> <HelpCircleIcon size={20} className="mr-1"/> Help</Link>
          <Link className="hover:underline flex items-center">
            <User size={20} className="mr-1" /> Account
          </Link>
          <Link to="/cart" className="relative hover:underline flex items-center">
            <ShoppingCart size={20} className="mr-1" />Cart {cartCount > 0 && ( 
              <span className="ml-1 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">{cartCount}</span>
            )} 
          </Link>
        </div>

        <div className="md:hidden relative">
          <Link>
            <ShoppingCart size={28} /> {cartCount > 0 && (
              <span className="absolute-top-2-right-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">{cartCount}</span>
            )} 
          </Link>
        </div>
      </div>

      <div className="px-4 py-3 bg-white flex justify-center">
        <input
          type="text"
          placeholder="Search products, brands and categories"
          className="w-full md:w-2/3 border rounded-l px-4 py-2 focus:outline-none"
        />
        <button className="bg-[#F68B1E] text-white px-4 py-2 rounded-r">
          Search
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t p-4 space-y-3">
          <Link className="block">Help</Link>
          <Link className="block">Account</Link>
          <Link className="block">Orders</Link>
          <Link to="/cart" className="block">Cart</Link>
          
        </div>
      )}
    </header>
  );
}

export default Header
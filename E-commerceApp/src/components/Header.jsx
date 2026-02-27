import { ShoppingCart, CircleUserRound } from "lucide-react";
import { useContext } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { centralContext } from "../ApiContext/UseContext";
import { Link } from "react-router-dom";


const Header = () => {
  const { cartProducts, username ,state,dispatch} = useContext(centralContext);

  
  console.log("user...", username);

  console.log("Home ...", cartProducts.length);

  const navigate = useNavigate();
  function navigateToCart() {
    navigate("/home/cart");
  }
  return (
    <div className="z-50 w-screen py-3 flex justify-between items-center px-5 bg-green-400 sticky top-0">
      <h1 className="font-bold text-4xl">
        <Link
          className="text-4xl  font-bold hover:underline"
          to="/home"
        >  Shopify</Link>
      </h1>

      <input
         onChange={(e)=>dispatch({type:"SEARCH",payload:e.target.value})}
        className="border px-6 py-2 rounded-xl bg-white w-96"
        type="text"
        placeholder="search items..."
      />

      {/* RIGHT SIDE GROUP */}
      <div className="flex items-center gap-6">
        {/* Cart */}
        <div className="relative">
          <ShoppingCart
            className="cursor-pointer active:scale-95 transition-transform"
            onClick={navigateToCart}
            size={40}
          />

          {cartProducts.length > 0 && (
            <span
              className="absolute -top-2 -right-2 
          bg-red-600 text-white text-xs font-bold 
          w-5 h-5 flex items-center justify-center rounded-full"
            >
              {cartProducts.length}
            </span>
          )}
        </div>

        {/* User */}
        <div className="flex items-center gap-2">
          <CircleUserRound className="cursor-pointer" size={40} />
          <p className="text-blue-700 font-semibold text-xl">
            {JSON.parse(localStorage.getItem("user"))}
          </p>
        </div>
         <Link className="text-xl font-bold hover:underline" to='/'>Logout</Link>

      </div>
    </div>
  );
};

export default Header;

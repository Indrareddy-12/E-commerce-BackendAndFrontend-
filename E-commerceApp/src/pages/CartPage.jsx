import React, { useContext, useEffect } from "react";
import { centralContext } from "../ApiContext/UseContext";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";
import CartProductCard from "../components/cartProductCard";
import AmountCard from "../components/AmountCard";

const CartPage = () => {
  const { userId, cartProducts, setCartProducts } = useContext(centralContext);

  cartProducts.map((prod)=>console.log('hmmm..',prod));

  return (
    <>
      <div className="flex">
        {cartProducts.length === 0 ? (
          <div className="flex bg-cyan-600 h-screen flex-col items-center justify-center gap-10  w-screen ">
            <h1 className="text-4xl font-bold text-white">
              Your cart is Empty{" "}
            </h1>
            <Link
              className="text-3xl  text-blue-800 font-extrabold hover:underline"
              to="/home"
            >
              Click here to shop ....
            </Link>
          </div>
        ) : (
          <div className="flex flex-wrap">
            {cartProducts.map((cartproduct) => (
            
              <>
                <div className="">
                  <CartProductCard cartproduct={cartproduct} />
                </div>
              </>
            ))}
          </div>
        )}
        <div className="border w-1/2 mt-4  ">
          {cartProducts.length === 0 ? (
            <h1>Total Amount: 0</h1>
          ) : (
            <AmountCard />
          )}
        </div>
      </div>
    </>
  );
};

export default CartPage;

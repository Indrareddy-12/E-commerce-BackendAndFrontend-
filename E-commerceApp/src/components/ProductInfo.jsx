import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { centralContext } from "../ApiContext/UseContext";
import ProductCard from "./ProductCard";

const ProductInfo = () => {
  const { products } = useContext(centralContext);
  const { id } = useParams();
  const productToView = products.find((product) => product.id === Number(id));
  if (!productToView) {
    return <p className="font-bold text-3xl text-center">Loading...</p>;
  }
  console.log("prod to view ", productToView);

  return (
  <div className="flex justify-center text-start h-screen   bg-gray-500">
    <div className="w-full max-w-4xl  p-5 mt-5 overflow-y none bg-white shadow rounded">

      <ProductCard
        product={productToView}
        buttonText="addToCart"
      />

      <p className="font-bold text-2xl text-green-700 mt-4">
        Category: {productToView.category.name}
      </p>

      <p className="mt-2">
        {productToView.description}
      </p>

    </div>
  </div>
);
};

export default ProductInfo;

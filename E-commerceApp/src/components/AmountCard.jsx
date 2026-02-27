import React, { useContext, useState } from "react";
import { centralContext } from "../ApiContext/UseContext";

const AmountCard = () => {
  const { cartProducts } = useContext(centralContext);

  const totalPrice = cartProducts.reduce((acc, item) => {
    return acc + Number(item.price) * Number(item.quantity);
  }, 0);
  return (
    <div>
      <thead className="bg-gray-200 mt-20">
        <tr>
          <th className="border p-3 text-left">Product</th>
          <th className="border p-3 text-left">Price</th>
          <th className="border p-3 text-left">Quantity</th>
          <th className="border p-3 text-left">Total</th>
        </tr>
      </thead>
      <tbody>
        {cartProducts.map((item) => (
          <tr key={item.id} className="hover:bg-gray-100">
            <td className="border p-3">{item.title}</td>
            <td className="border p-3">${item.price}</td>
            <td className="border p-3">{item.quantity}</td>
            <td className="border p-3">
              ${Number(item.price) * Number(item.quantity)}
            </td>
          </tr>
        ))}
      </tbody>
      <div>
        <h1 className="font-bold text3xl my-5">Total Amount : $ {totalPrice}</h1>
      </div>
    </div>
  );
};

export default AmountCard;

import React, { useContext, useEffect, useReducer, useState } from "react";
import ProductCard from "../components/ProductCard";
import { centralContext } from "../ApiContext/UseContext";
import CategoryButton from "../components/CategoryButton";



const HomePage = () => {
  const { products, setCartProducts, cartProducts, setProducts, userId ,state,dispatch} =
    useContext(centralContext);
  //copy of products...

  useEffect(()=>{
    if(products.length>0){
      dispatch({type:"LOAD_PRODUCTS",payload:products})
    }
  },[products])
  const [renderingProducts, setRenderingProducts] = useState([...products]);

  function addToCart(product) {
    console.log("added to cart..", product);

    setCartProducts((prevCart) => {
      const productExists = prevCart.find((item) => item.id === product.id);
      let updatedProduct;
      let updatedItem;

      if (productExists) {
        // increase quantity
        updatedProduct = prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
        updatedItem = updatedProduct.find((item) => item.id === product.id);
      } else {
        // add new product
        updatedItem = { ...product, quantity: 1 };
        updatedProduct = [...prevCart, updatedItem];
      }
      sendToBackendDB(updatedItem);
      return updatedProduct;
    });
  }

  async function sendToBackendDB(product) {
    const cartProductToStoreInDb = {
      userId: userId,
      productId: product.id,
      title: product.title,
      category: product.category.name,
      image: product.image,
      price: product.price,
      quantity: product.quantity,
    };

    const respone = await fetch("http://localhost:1122/cart/addToCart", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(cartProductToStoreInDb),
    });
    console.log(await respone.json());
  }
  const uniqueCategories = [
    ...new Set(products.map((product) => product.category?.name)),
  ];


  function handleCategoryClick(category) {}

  return (
    <>
      {products.length == 0 ? (
        <p className="font-bold text-2xl text-center mx-50 mr-50">Loading...</p>
      ) : (
        <>
          <div className="flex flex-wrap">
            {uniqueCategories.map((category) => (
              //  console.log('categories..',product.category.name)
              <CategoryButton
                onClick={() => dispatch({ type: "SET_CATEGORY", payload:category })}
                category={category}
              />
            ))}
          </div>
          <div className="flex flex-wrap gap-4">
            {state.displayList.map((product) => (
              <ProductCard
                product={product}
                buttonText="addTocart"
                onClickButton={() => addToCart(product)}
              />
            ))}
          </div>
        </>
      )}
    </>
  );
};

export default HomePage;

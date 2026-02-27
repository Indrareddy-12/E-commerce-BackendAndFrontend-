import { createContext, useState, useEffect, useReducer } from "react";

export const centralContext = createContext();

const UseContextProvider = ({ children }) => {
  const initialState = {
    allProducts: [],
    category:"",
    displayList: [],
    searchQuery: "",
  };

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [userId, setUserId] = useState(1);
  const [products, setProducts] = useState([]);
  const [cartProducts, setCartProducts] = useState([]);
  const [state, dispatch] = useReducer(ProductsReducer, initialState);

  
  function applyMultipleFilters(products, category, searchQuery) {
    return products.filter((product) => {
      const byCategory =category==""|| product.category?.name === category;
      const bySearch = product.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      return byCategory && bySearch;
    });
  };
  function ProductsReducer(state, action) {
    switch (action.type) {
      case "LOAD_PRODUCTS":
        return {
          ...state,
          allProducts: action.payload,
          displayList: action.payload,
        };

      case "SET_CATEGORY":
        const categoryName = action.payload;
        if (categoryName === "") {
          return { ...state, displayList: state.allProducts };
        } else {
          return {
            ...state,
            category:action.payload,
            displayList: applyMultipleFilters(
              state.allProducts,
              action.payload,
              state.searchQuery,
            ),
          };
        }
      case "SEARCH": {
        return {
          ...state,
          searchQuery:action.payload,
          displayList: applyMultipleFilters(
            state.allProducts,
            state.category,
            action.payload,
          ),
        };
      }

      default:
        return state;
    }
  }

  //fetch products for 3rd party api
  useEffect(() => {
    async function fetchProducts() {
      const response = await fetch("https://api.escuelajs.co/api/v1/products");
      if (!response.ok) {
        console.log("error occured while fetching the Api..");
      }
      const result = await response.json();
      console.log(result);
      setProducts(result);
    }
    fetchProducts();
  }, []);

  //fetch cart products of login user
  useEffect(() => {
    const fetchProductsFromDB = async () => {
      let id = JSON.parse(localStorage.getItem("userId"));

      const response = await fetch(`http://localhost:1122/user/getCart/${id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userId),
      });

      const cartProductResponse = await response.json();

      const formattedCartProducts = cartProductResponse.map((product) => {
        return {
          productId: product.productId,
          title: product.title,
          image: product.image,
          category: product.category,
          price: product.price,
          quantity: product.quantity,
        };
      });

      setCartProducts(formattedCartProducts);

      console.log("kkk..", formattedCartProducts);
    };
    fetchProductsFromDB();
  }, [userId]);

  //to delete from db
  async function removeProduct(id) {
    const productToDelete = cartProducts.filter((product) => product.id === id);
    console.log("productForDeleting ", productToDelete);

    let productId = id;
    let userId = JSON.parse(localStorage.getItem("userId"));

    const response = await fetch(
      `http://localhost:1122/cart/deleteCartProduct/${userId}/${productId}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    const resultFromBackend = await response.json();
    console.log("backend result for deleting from cart", resultFromBackend);

    setCartProducts((prev) => prev.filter((product) => product.id !== id));
  }

  return (
    <centralContext.Provider
      value={{
        username,
        setUsername,
        password,
        setPassword,
        products,
        setProducts,
        cartProducts,
        setCartProducts,
        userId,
        setUserId,
        removeProduct,
        state,
        dispatch,
      }}
    >
      {children}
    </centralContext.Provider>
  );
};

export default UseContextProvider;

import { useContext } from "react";
import { centralContext } from "../ApiContext/UseContext";

function searchReducer(state, action) {
  const { setProducts } = useContext(centralContext);

  switch (action.type) {
    case "BY_CATEGORY":
      return {
        ...state,
        selectedCategory: action.payload,
        setProducts: action.payload,
      };
    case "RESET":
      return state;

    default:
      return state;
  }
}

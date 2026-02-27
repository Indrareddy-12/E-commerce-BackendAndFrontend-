import { CirclePlus, CircleMinus } from "lucide-react";
import { useContext } from "react";
import { centralContext } from "../ApiContext/UseContext";

const CartProductCard = ({cartproduct}) => {

  const { setCartProducts, cartProducts } = useContext(centralContext);
  const { title, image, price, quantity, id } = cartproduct;

  console.log('cart product details',title, image, price, quantity,id )
  const {removeProduct}=useContext(centralContext);

  function increaseCount() {
    setCartProducts((prev) => {
      return prev.map((item) =>
        item.id == id ? { ...item, quantity: item.quantity + 1 } : item,
      );
    });
  }
  function decreaseCount() {
    setCartProducts((prev) => {
      return prev.map((item) =>
        item.id == id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      );
    });
  }

  return (
    <>
      <div className="w-fit h-fit p-5  mt-3">
        <img
          className="object-cover w-70 h-50 rounded hover:shadow-2xl hover:-translate-y-1 
          transition-all duration-200  cursor-pointer overflow-hidden"
          src={image}
          alt="img"
        />
        <h1 className="truncate">{title}</h1>
        <p className="text-blue-800">price : ${price}</p>
        <div className="flex justify-between gap-2">
          <CirclePlus
            className="active:scale-110 "
            onClick={() => increaseCount()}
            size={40}
          />
          <span className="text-xl font-bold">{quantity}</span>
          <CircleMinus
            className="active:scale-110"
            onClick={() => decreaseCount()}
            size={40}
          />
        </div>
        <button
          onClick={() => removeProduct(id)}
          className="border px-2 bg-red-700 text-white rounded-xl active:scale-x-90 "
        >
          Remove product
        </button>
      </div>
    </>
  );
};

export default CartProductCard;

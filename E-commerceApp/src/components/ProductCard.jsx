import { Link } from "react-router-dom";

const ProductCard = ({ product, buttonText, onClickButton }) => {
  return (
    <div
      className="
      w-full 
      sm:w-72 
      md:w-80 
      lg:w-72
      bg-white 
      shadow-md 
      rounded-2xl 
      p-4 
      flex 
      flex-col 
      items-center
      transition-all 
      hover:shadow-xl
    "
    >
      {/* Image Section */}
      <Link
        to={`/home/product/${product.id}`}
        className="w-full flex justify-center"
      >
        <img
          className="
            object-cover 
            h-48 
            w-48 
            sm:h-52 
            sm:w-52
            rounded-xl 
            hover:-translate-y-1 
            transition-all 
            duration-200 
            cursor-pointer
          "
          src={product.images?.[0]}
          alt={product.title}
        />
      </Link>

      {/* Product Info */}
      <div className="w-full text-center mt-3">
        <h1 className="truncate font-semibold text-lg">{product.title}</h1>

        <p className="text-blue-800 font-bold mt-1">price: ${product.price}</p>
      </div>

      {/* Button */}
      <button
        onClick={() => onClickButton(product)}
        className={`
          mt-4 
          w-full 
          py-2 
          rounded-xl 
          font-semibold 
          transition-all 
          active:scale-95
          ${
            buttonText === "addTocart"
              ? "bg-cyan-700 text-white hover:bg-cyan-900"
              : "bg-red-700 text-white hover:bg-red-900"
          }
        `}
      >
        {buttonText}
      </button>
    </div>
  );
};

export default ProductCard;

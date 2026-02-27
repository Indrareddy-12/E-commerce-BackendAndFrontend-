import { createRoot } from "react-dom/client";
import "./index.css";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
  useNavigate,
  useParams,
} from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage.jsx";
import App from "./App";
import Layout from "./layout/Layout.jsx";
import UseContextProvider from "./ApiContext/UseContext.jsx";
import CartPage from "./pages/CartPage.jsx";
import ProductInfo from "./components/ProductInfo.jsx";

const router = createBrowserRouter([
  { path: "/", element: <Navigate to="/login" /> },
  { path: "/login", element: <LoginPage /> },
  { path: "register", element: <RegisterPage /> },

  {
    path: "/home",
    element: <Layout />,
    children: [
      { path: "", element: <HomePage /> },
      { path: "product/:id", element: <ProductInfo /> },
      { path: "cart", element: <CartPage /> }
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <>
    <UseContextProvider>
      <RouterProvider router={router} />
    </UseContextProvider>
  </>,
);

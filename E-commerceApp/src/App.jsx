import { Outlet } from "react-router-dom"
import Home from "../../Notes-React/src/Pages/Home.Jsx"
import LoginPage from "./pages/LoginPage"
import RegisterPage from "./pages/RegisterPage"

function App() {


  return (
    <>
   <Outlet/>
    </>
  )
}

export default App

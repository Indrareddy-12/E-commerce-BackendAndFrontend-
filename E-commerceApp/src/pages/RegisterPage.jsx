import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
const RegisterPage = () => {

  const navigate = useNavigate();

  const [registerData, setRegisterData] = useState({
    username: "",
    password: "",
    email: "",
    country: ""
  });

  function handleChange(e) {
    setRegisterData({
      ...registerData,
      [e.target.name]: e.target.value
    });
  }

  async function handleRegister(e) {
    e.preventDefault();

    const { username, password, email, country } = registerData;
    if (!username || !password || !email || !country) {
    alert("Please fill all fields");
    return;
  }
    //post request to save in database ....
     const url="http://localhost:1122/user/register"
     const response= await fetch(url,{
      method:'POST',
      headers:{
        "Content-Type":"application/json"
      },
      body: JSON.stringify(registerData)
     });
     if(!response.ok){
      console.log('error');
     }

     const res=await response.json();
     console.log(res);
          

    if (username && password && email && country) {
      navigate('/');
    } else {
      alert("Please fill all fields");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-700 to-blue-900">
      <div className="min-w-80 border p-10 bg-white rounded-2xl shadow-xl">
        <h1 className="font-bold text-2xl text-center mb-5">Register</h1>

        <form onSubmit={handleRegister} className="flex flex-col gap-5">

          <input
            name="username"
            value={registerData.username}
            onChange={handleChange}
            className="border px-3 rounded py-2"
            type="text"
            placeholder="Enter username"
          />

          <input
            name="password"
            value={registerData.password}
            onChange={handleChange}
            className="border px-3 rounded py-2"
            type="password"
            placeholder="Enter password"
          />

          <input
            name="email"
            value={registerData.email}
            onChange={handleChange}
            className="border px-3 rounded py-2"
            type="email"
            placeholder="Enter email"
          />

          <input
            name="country"
            value={registerData.country}
            onChange={handleChange}
            className="border px-3 rounded py-2"
            type="text"
            placeholder="Enter country"
          />

          <button
            type="submit"
            className="bg-cyan-800 text-white py-2 rounded hover:bg-cyan-700 transition"
          >
            Register
          </button>

        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
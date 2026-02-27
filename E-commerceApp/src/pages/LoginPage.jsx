import React, { use, useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { centralContext } from '../ApiContext/UseContext';

const LoginPage = () => {

   const {username,setUsername,password,setPassword,setUserId} =useContext(centralContext)
  
  const navigate=useNavigate();

  async function handleLogin(e) {
    e.preventDefault()    
    const userLoginDetails={
      username:username,
      password:password
    }
  const response=await fetch("http://localhost:1122/user/verifyLogin",{
     method:'POST',
     headers:{
      "Content-Type":"application/json"
     },
     body:JSON.stringify(userLoginDetails)
  })
  localStorage.setItem('user',JSON.stringify(username))

  const result=await response.json()

  let userId=result.id
  localStorage.setItem('userId',JSON.stringify(userId))
  setUserId(result.id)
  if(response.ok){
    navigate("/home")
  } else{
    alert('invalid credentials.')
  }
  
  }
  return (
    <div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-700 to-blue-900'>

      <div className='bg-white text-gray-800 p-8 rounded-2xl shadow-2xl w-80'>

        <h1 className='text-2xl font-bold text-center mb-6'>
          Login
        </h1>
        <form onSubmit={handleLogin} className='flex flex-col gap-4'>
          <input
            type='text'
            placeholder='Enter username'
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className='border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500'
          />
          <input
            type='password'
            placeholder='Enter password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className='border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500'
          />

          <button
            type='submit'
            className='bg-cyan-600 text-white py-2 rounded-lg hover:bg-cyan-700 transition transform hover:scale-105 active:scale-95'
          >
            Login
          </button>

        </form>

        <div className='flex justify-between items-center mt-4 text-sm'>

          <button className='text-cyan-600 hover:underline'>
            Forgot Password?
          </button>

          <Link to='/register' className='text-cyan-600 hover:underline'>
            Register
          </Link>

        </div>

      </div>

    </div>
  )
}

export default LoginPage
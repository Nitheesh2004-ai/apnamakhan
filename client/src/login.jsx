import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import signup from './signup'
import { toast } from 'react-toastify'
import axios from "axios"
import { useState } from 'react'
import { useEffect } from 'react'

function login() {

  const [username, setUsername]=useState();
  const [password, setPassword]=useState()
  const navigate = useNavigate();    
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:4010', {
        username,
        password
      });
      const userId = response.data.id;
      toast.success('Login successful!');
      navigate('/realestate');
    } catch (error) {
      toast.error('Login failed. Please try again.');
    }
  };
  
  return (
      <div className='flex  flex-col h-screen justify-center items-center border-1'>
      <div className=' rounded-2xl border w-full max-w-sm p-10'>
       <h1 className='text-2xl text-green-600 ml-15 mb-10 font-bold'>Login</h1>
       <form onSubmit={handleSubmit} className='flex flex-col justify-around'>
        <div className='flex flex-row gap-3'>
          <label htmlFor="email" className='flex flex-row'>
            <p className='text-md font-bold'>Email</p>
            <p className='ml-10'>:</p>
          </label>
          <input type="text" 
          name='email' placeholder='Enter Your Username' 
          className='rounded border border-solid border-black appearance-auto'
          onChange={(e) => setUsername(e.target.value)}/>
        </div><br />
        <div className='flex flex-row gap-3'>
          <label htmlFor="password" className='flex flex-row'>
            <p className='text-md font-bold'>Password</p>
            <p className='ml-2.5'>:</p>
          </label>
          <input type="password" 
          name='password' placeholder='Enter Your Password' 
          className='rounded border border-solid border-black appearance-auto'
          onChange={(e) => setPassword(e.target.value)}/>
        </div><br />
        <div className='flex'>
          <div>
           <button type='submit' className='rounded w-20 ml-10 hover:bg-cyan-600'>Login</button>
          </div>
         <div className='rounded border border-solid border-black w-20 flex justify-center items-center ml-10 mt-2 hover:bg-slate-500'>
            <a href="./signup" className='text-md text-black'>SignUp</a>   
         </div>
        </div>
       </form>
      </div>
    </div>
  )
}

export default login


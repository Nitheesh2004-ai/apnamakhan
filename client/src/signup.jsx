import React from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify'
import { useState } from 'react'

function Signup() {
  const [name, setName]=useState();
  const [username, setUsername]=useState();
  const [password, setPassword]=useState()

  const navigate = useNavigate();


  const handleLogin = (e) =>{
    e.preventDefault();
    axios.post('http://localhost:4010', {name, username, password})
    .then(result => {
      console.log(result)
      navigate('/realestate')
      toast.success("Successfully Signed Up")
    })
  }
  return (
    <div className='container'>
        <div className="flex flex-col mt-40 items-center justify-center">
          <h1 className='text-2xl text-green-600 mb-5 font-bold'>SignUp</h1>
            <form className='flex flex-col items-center' onSubmit={handleLogin}>
                <div className="flex flex-row">
                  <label className='flex flex-row gap-3'><p className='text-md font-bold'>Name</p><p className='ml-2.5 mr-2'>:</p></label>
                  <input type="text" 
                  placeholder='Enter Your Name'
                  className='rounded border border-solid border-black appearance-auto' 
                  onChange={(e) => setName(e.target.value)} />
                </div><br />
                <div className='flex flex-row gap-3'>
                  <label htmlFor="email" className='flex flex-row'>
                    <p className='text-md font-bold'>Email</p>
                    <p className='ml-5'>:</p>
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
                <button type='submit' className='rounded border border-solid border-black  w-20  hover:bg-slate-500'>SignUp</button>
                <a href="./" className='rounded border border-solid border-black w-20 flex justify-center items-center mt-2 hover:bg-slate-500'>Login</a>
            </form>
        </div>        
    </div>
  )
}

export default Signup

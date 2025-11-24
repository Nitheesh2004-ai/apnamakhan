import React from 'react'
import img1 from './imgs/build1.avif'
import img2 from './imgs/logo.png'
import img4 from './imgs/pic.png'
import { IoIosHome } from "react-icons/io";
import { FaArrowRight } from "react-icons/fa6";
import { FaArrowLeft } from "react-icons/fa6";
import img3 from './imgs/build2.png'
import { FaRegCircleCheck } from "react-icons/fa6";
import { CiSearch } from "react-icons/ci";
import { MdOutlineSupportAgent } from "react-icons/md";
import { BsStars } from "react-icons/bs";
import { MdOutlinePhotoSizeSelectActual } from "react-icons/md";
import { CiDollar } from "react-icons/ci";
import { MdOutlinePayment } from "react-icons/md";
import { MdGroups } from "react-icons/md";
import img5 from './imgs/house1.webp'
import img6 from './imgs/house2.jpg'
import img7 from './imgs/house3.webp'
import { MdOutlineBathtub } from "react-icons/md";
import { FaBed } from "react-icons/fa";
import { PiCubeFocus } from "react-icons/pi";


function Realestate() {
  return (
    <div className='container'>
        <div className="top">
          <img src={img1} className='w-screen h-screen'/>
            <div className='absolute top-8 left-4'><img src={img2} className='rounded-4xl w-30'/></div>
            <ul className='absolute top-8 left-135 flex gap-8 text-black text-xl'>
              <a href='#'>Home</a>
              <a href='#'>About</a>
              <a href='#'>Listing</a>
            </ul>
            <div className='absolute top-8 right-4 w-35 flex items-center justify-center rounded-md text-xl hover:bg-sky-200'><a href="#">Contact Agent</a></div>
            </div>
            <div>
              <div className='absolute top-40 left-20 text-5xl text-white font-bold '>
              <p>Simplifying Property <br /> Buying, Selling, And Renting</p>
            </div>
            <div>
              <p className='absolute top-70 left-20 text-white opacity-60 '>Your life evolves, and your home should too. We design flexible living spaces that adapt to your <br /> current needs, ensuring comfort, functionality, and style at every stage of life.</p>
            </div>
            <div>
              <a href="#" className='absolute top-90 left-20 bg-white rounded-md w-35 flex justify-center items-center h-8 hover:bg-cyan-200'>Explore Listings</a>
            </div>
            <div className='absolute top-95 right-25 bg-white h-30 p-3 rounded-md'>
              <div className='flex flex-row'><span className='mt-2 ml-1 mr-2'><IoIosHome /></span><p className='text-xl font-bold'>Modern Family Home</p></div>
              <p className='mt-2 mb-2 mr-2 ml-2'>1234 Maple Avenue, Greenfield, Tx</p>
              <a href="#" className='rounded-lg border-2 text-white bg-black pl-20 pr-20 pt-1.5 pb-1.5 hover:bg-blue-400 '>View Details</a>
            </div>
            <div className='absolute top-138 right-10 flex justify-around items-center' >
              <a href="#" className='bg-white mr-8 rounded-4xl p-1 text-2xl hover:opacity-20'><FaArrowLeft /></a>
              <a href="#" className='bg-white rounded-4xl p-1 text-2xl hover:opacity-20'><FaArrowRight /></a>
            </div>
          </div>
          <div className='flex flex-row mt-7 justify-around items-center'>
            <p className='font-bold text-3xl'>Connecting People With <br /> Perfect Properties</p>
            <p className='ml-80'>Urbanet is a leading real estate platform dedicated to <br /> connecting buyers, sellers, and renters with their <br />perfect property</p>
          </div>
          <div>
            <img src={img3} className='w-280 h-100 mt-10 ml-18'/>
          </div>
          <div className='flex flex-col'>
            <div className='flex flex-row justify-around items-center mt-10'>
              <p className='text-3xl font-bold'>What We Offer</p>
              <p>We are redefining real estate with innovation and <br /> excellence</p>
            </div>
            <div className='ml-25'>
              <img src={img4} />
            </div>
          </div>
          <div>
            <div className='flex flex-row justify-around items-center mt-10'>
              <p className='text-3xl font-bold'>Discover The Facilities <br /> We Offer At Urbanet</p>
              <p>with innovative solutions, market expertise, and a <br /> customer-first approach, we simplify the process to <br /> ensure a smooth experience.</p>
            </div>
            <div className='grid grid-cols-4 gap-3 mt-10 ml-10'>
              <div className='h-{12rem} w-70  border rounded-lg py-2 px-2' >
                <FaRegCircleCheck className='text-3xl text-black m-2' />
                <p className='text-xl font-bold'>Verified Property Listings</p>
                <p>100% trusted properties for <br /> peace of mind.</p>
              </div>
              <div className='h-{12rem} w-70  border rounded-lg py-2 px-2'>
                <CiSearch className='text-3xl m-2' />
                <p className='text-xl font-bold'>Advanced Search Filters</p>
                <p>Find properties tailored to your <br /> preferences.</p>
              </div>
              <div className='h-{12rem} w-70  border rounded-lg py-2 px-2'>
                <MdOutlineSupportAgent className='text-3xl m-2' />
                <p className='text-xl font-bold'>Expert Support</p>
                <p>Agents and consultants at your <br /> service.</p>
              </div>
              <div className='h-{12rem} w-70  border rounded-lg py-2 px-2'>
                <BsStars className='text-3xl m-2'/>
                <p className='text-xl font-bold'>User-Friendly Platform</p>
                <p>Simple navigation for seamless <br /> browsing.</p>
              </div>
              <div className='h-{12rem} w-70  border rounded-lg py-2 px-2'>
                <MdOutlinePhotoSizeSelectActual className='text-3xl m-2'/>
                <p className='text-xl font-bold'>Virtual Tours</p>
                <p>Explore properties from the <br /> comfort of your home.</p>
              </div>
              <div className='h-{12rem} w-70  border rounded-lg py-2 px-2'>
                <CiDollar className='text-2xl m-2'/>
                <p className='text-xl font-bold'>Affordable Pricing</p>
                <p>Competitive rates for every <br /> budget.</p>
              </div>
              <div className='h-{12rem} w-70  border rounded-lg py-2 px-2'>
                <MdOutlinePayment className='text-2xl m-2'/>
                <p className='text-xl font-bold'>Flexible Payment Options</p>
                <p>Tailored payment plan for <br /> ease.</p>
              </div>
              <div className='h-{12rem} w-70  border rounded-lg py-2 px-2'>
                <MdGroups className='text-2xl m-2'/>
                <p className='text-xl font-bold'>Community Insights</p>
                <p>Discover neighbourhoods that fit <br /> your lifestyle.</p>
              </div>
            </div>
          </div>
          <div className='flex items-center justify-center mt-10 font-bold'>
            <p className='text-4xl text-justify'>Explore And Browse Our <br /> Exclusive Property Listings</p>
          </div>
          <div className='grid grid-cols-3 gap-4 mt-10 ml-10 mr-10'>
            <div>
              <div className='relative'>
                <a href='#' className='absolute left-50 rounded-full bg-white w-20 pl-3 mt-1'>Houses</a>
                <a href='#' className='absolute left-75 rounded-full bg-white w-20 pl-3 mt-1'>For Sale</a>
                <img src={img6}/>
              </div>
              <div className='flex flex-row justify-between text-lg font-bold'>
                <p>Family Home</p>
                <p>$350,000</p>
              </div>
              
              <p className='border-b pb-8'>Experience the perfect blend of elegance and comfort <br /> in our family luxury homes.</p>

              <div className='flex flex-row justify-between'>
                <div className='flex flex-row'>
                  <MdOutlineBathtub className='mt-1'/>
                  <p className='ml-1'>5 bathrooms</p>
                </div>
                <div className='flex flex-row'>
                  <FaBed className='mt-1'/>
                  <p className='ml-1'>3 bedrooms</p>
                </div>
                <div className='flex flex-row'>
                  <PiCubeFocus className='mt-1'/>
                  <p className='ml-1'>2000 sqft</p>
                </div>
              </div>

            </div>
            <div>
              <div className='relative'>
                <a href='#' className='absolute left-50 rounded-full bg-white w-15 pl-3 mt-1'>Villa</a>
                <a href='#' className='absolute left-70 rounded-full bg-white w-20 pl-3 mt-1'>For Rent</a>
                <img src={img5} className='h-55 w-100'/>
              </div>
              <div className='flex flex-row justify-between text-lg font-bold'>
                <p>Spacious Suburban Villa </p>
                <p>$850,000</p>
              </div>
              
              <p className='border-b pb-8  mb-2'>Escape to tranquity with our spacious Suburban Villa, <br /> where elegance meets cmfort.</p>
              <div className='flex flex-row justify-between'>
                <div className='flex flex-row'>
                  <MdOutlineBathtub className='mt-1'/>
                  <p className='ml-1'>5 bathrooms</p>
                </div>
                <div className='flex flex-row'>
                  <FaBed className='mt-1'/>
                  <p className='ml-1'>5 bedrooms</p>
                </div>
                <div className='flex flex-row'>
                  <PiCubeFocus className='mt-1'/>
                  <p className='ml-1'>4000 sqft</p>
                </div>
              </div>
            </div>
            <div>
              <div>
                <div className='relative'>
                  <a href="#" className='absolute left-40 rounded-full bg-white w-28 pl-3 mt-1'>Guest House</a>
                  <a href="#" className='absolute left-70 rounded-full bg-white w-20 pl-3 mt-1'>For Sale</a>
                  <img src={img7} className='h-55 w-100'/>
                </div>
                <div className='flex flex-row justify-between text-lg font-bold'>
                  <p>Cozy Downtown Apartment</p>
                  <p>$400,000</p>
                </div>

                <p className='border-b pb-2 mb-2'>Experience the best of city living in our Cozy Downtown  Apartment, where modern design meets convenience.</p>
                 <div className='flex flex-row justify-between'>
                <div className='flex flex-row'>
                  <MdOutlineBathtub className='mt-1'/>
                  <p className='ml-1'>3 bathrooms</p>
                </div>
                <div className='flex flex-row'>
                  <FaBed className='mt-1'/>
                  <p className='ml-1'>3 bedrooms</p>
                </div>
                <div className='flex flex-row'>
                  <PiCubeFocus className='mt-1'/>
                  <p className='ml-1'>3000 sqft</p>
                </div>
              </div>

              </div>
            </div>

          </div>
          <div className='flex justify-center items-center mt-8'>
            <a href='#' className='rounded-xl border bg-black text-white px-5 py-1.5'>View More</a>
          </div>


    </div>
  )
}

export default Realestate

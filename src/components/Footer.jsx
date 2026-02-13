import React from 'react'
import { FaInstagram, FaPinterest, FaFacebook, FaYoutube } from "react-icons/fa"
import { IoLogoTiktok } from "react-icons/io5"

const Footer = () => {
  return (
    <div className="pb-6">
      <div className='mt-12 flex flex-col lg:flex-row justify-between gap-8 lg:gap-0 mx-6 ml-8 mr-10 mb-10'>  
        <div className='flex flex-col sm:flex-row gap-12 sm:gap-8 lg:gap-20 font-medium'>
          <div className='flex flex-col gap-2'>
            <a href="#" className="hover:underline">About Ref</a>
            <a href="#" className="hover:underline">Stores</a>
            <a href="#" className="hover:underline">Careers</a>
            <a href="#" className="hover:underline">Affiliates</a>
          </div>

          <div className='flex flex-col gap-2'>
            <a href="#" className="hover:underline">FAQ</a>
            <a href="#" className="hover:underline">Contact</a>
            <a href="#" className="hover:underline">Size guide</a>
            <a href="#" className="hover:underline">E-gift cards</a>
          </div>

          <div className='flex flex-col gap-2'>
            <a href="#" className="hover:underline">Sign in</a>
            <a href="#" className="hover:underline">Returns & exchanges</a>
            <a href="#" className="hover:underline">Order lookup</a>
            <a href="#" className="hover:underline">Nigeria</a>
          </div>
        </div>

        <div>
          <h5 className='text-[12px] font-medium mb-4'>We make great emails</h5>
          <div className="flex items-center gap-3">
            <label htmlFor="footer-email" className="sr-only">Email</label>
            <input id="footer-email" name="email" type="email" placeholder='Give us your email' className='border px-4 py-3' aria-label="Email for newsletter" />
            <button type="button" className='border px-4 py-3 bg-black text-white hover:bg-white hover:text-black'>Sign up</button>
          </div>
          <div className='flex mt-8 gap-4'>
            <FaInstagram className="w-5 h-5" />
            <IoLogoTiktok className="w-5 h-5" />
            <FaPinterest className="w-5 h-5" />
            <FaFacebook className="w-5 h-5" />
            <FaYoutube className="w-5 h-5" />
          </div>
        </div>
      </div>  

      <div className='text-[12px] font-medium space-x-6 m-6'>
        <a href="#" className="hover:underline">Do not sell or share my info</a>
        <a href="#" className="hover:underline">Terms</a>
        <a href="#" className="hover:underline">Privacy</a>
        <a href="#" className="hover:underline">California Privacy Notice</a>
        <a href="#" className="hover:underline">Sitemap</a>
        <a href="#" className="hover:underline">Accessibility</a>
        <a href="#" className="hover:underline">CA Supply Chain</a>
      </div>   
      <p className='text-[12px] font-medium text-gray-500 mt-4 mb-8 ml-6'>&copy; 2025 Reformation</p>   
    </div>
  )
}

export default Footer
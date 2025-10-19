import React from 'react'
import white from '../assets/white.svg'
import logo from '../assets/logo.svg'

const Footer = () => {
  return (
    <div className='bg-[#302E3F] pt-[45px] pb-[45px] pl-[145px] pr-[145px]'>
    <div className='flex items-center gap-[20px]'>
    <img src={white} alt="" />
    <h1 className='text-[28px] text-white'>Your new finance team</h1>
    </div>
    <div className='flex justify-evenly pt-[30px]'>
    <div>
        <h1 className='text-white text-[18px]'>How it works</h1>
        <h1 className='text-[#C5E9EA] text-[16px]'>Hassle Free Switching</h1>
    </div>
    <div>
        <h1 className='text-white text-[18px]'>What we do</h1>
        <h1 className='text-[#C5E9EA] text-[16px]'>Finance Teams</h1>
        <h1 className='text-[#C5E9EA] text-[16px]'>Tax</h1>
        <h1 className='text-[#C5E9EA] text-[16px]'>R&D Tax Credits</h1>
        <h1 className='text-[#C5E9EA] text-[16px]'>A platform for success</h1>
        <h1 className='text-[#C5E9EA] text-[16px]'>Software Integrations</h1>
    </div>
    <div>
        <h1 className='text-white text-[18px]'>Who we help</h1>
        <h1 className='text-[#C5E9EA] text-[16px]'>Startups</h1>
        <h1 className='text-[#C5E9EA] text-[16px]'>Small Business</h1>
        <h1 className='text-[#C5E9EA] text-[16px]'>Medium Business</h1>
        <h1 className='text-[#C5E9EA] text-[16px]'>CFO & Head of Finance</h1>

    </div>
    <div>
        <h1 className='text-white text-[18px]'>Resources</h1>
        <h1 className='text-[#C5E9EA] text-[16px]'>Case Studies</h1>
        <h1 className='text-[#C5E9EA] text-[16px]'>Blogs</h1>
        <h1 className='text-[#C5E9EA] text-[16px]'>Guides</h1>
        <h1 className='text-[#C5E9EA] text-[16px]'>Podcasts</h1>
    </div>
    <div>
        <h1 className='text-white text-[18px]'>Company</h1>
        <h1 className='text-[#C5E9EA] text-[16px]'>About Us</h1>
        <h1 className='text-[#C5E9EA] text-[16px]'>Careers</h1>
        <h1 className='text-[#C5E9EA] text-[16px]'>Contact Us</h1>
    </div>
    </div>
    <div>
    <div className='ml-[130px] pt-[50px]'>
        <h1 className='text-white text-[18px]'>Speak to us</h1>
        <h1 className='text-[#C5E9EA] text-[16px]'>Call 020 4530 8432</h1>
        <h1 className='text-[#C5E9EA] text-[16px]'>Refer a friend for £175</h1>
        <h1 className='text-[#C5E9EA] text-[16px]'>Partner with us</h1>
    </div>
    </div>
    <div className='flex justify-evenly items-end pt-[40px]'>
        <h1 className='text-[#C5E9EA] text-[16px]'>© Accountancy Cloud 2021</h1>
        <h1 className='text-[#C5E9EA] text-[16px]'>Privacy Policy & Cookies</h1>
        <h1 className='text-[#C5E9EA] text-[16px]'>Terms of Service</h1>
        <img src={logo} alt="" />
    </div>
    </div>
  )
}

export default Footer
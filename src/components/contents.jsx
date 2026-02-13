import React from 'react'

const Main = ({Image, Name, Text }) => {
  return (
    <div className='relative w-full h-[1000px]  font-serif'>
        <img src={Image} alt="main image"/>
        <div className='absolute inset-0 flex flex-col mt-40px text-center items-center font-poppins justify-center text-white'>
         <h3 className='text-4xl font-medium '>{Name}</h3>
         <p className='text-lg'>{Text}</p>           
        </div>
    </div>
  )
}

export default Main
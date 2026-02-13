import React from 'react'

const Main = ({ Image, Name, Text, children }) => {
  return (
    <div className='relative w-full h-screen '>
      <img src={Image} alt={Name || 'Main image'} className='w-full h-full object-cover '/>
      <div className='absolute inset-0 flex flex-col text-center justify-center items-center text-white '>
        <span className='text-4xl'>{children}</span>
        {Name && <h2 className='text-4xl font-bold mb-2 '>{Name}</h2>}
        {Text && <p className='text-xl justify-center cursor-pointer'>{Text}</p>}
      </div>
    </div> 
  )
}

export default Main
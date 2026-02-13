import React from 'react'

const Row = ({Image, Name, Text }) => {
  return (
    <div className='flex flex-row mt-10 relative'>
        {chi}
        <div className='absolute inset-0'>
            <span></span>
            <img src={Image} alt="dress" className='w-full object-cover' />
            <h4 className='text-sm font-medium '>{Name} </h4>
            <p className='text-lg font-medium'>{Text}</p>
        </div>
        
    </div>
  )
}

export default Row
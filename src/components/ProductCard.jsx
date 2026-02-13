import React from 'react'

const ProductCard = ({Image, name,Text}) => {
  return (
    <div className='flex flex-row'>
        <div className=''>
            <img src={Image}  className='w-[300px]' />
            <h4 className='text-lg font-medium'>{name} </h4>
            <p>{Text}</p>
        </div>
    </div>
  )
}

export default ProductCard
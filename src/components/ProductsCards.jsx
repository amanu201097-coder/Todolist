import React from 'react'
import  {products}  from '../data'
const ProductsCards = () => {
  return (
    <div>
      {products.map((producst) => (
        <div>
          <p>{producst.name}</p>
          <p>{producst.price}</p>
          <img src={producst.img} alt="" />
        </div>
   
      ))}
    </div>
  )
}

export default ProductsCards
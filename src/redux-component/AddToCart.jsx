import React from 'react'
import { useSelector } from 'react-redux'

const AddToCart = () => {

  const selector = useSelector((state)=>state.cart.value);
  console.log(selector)
  return (
    <div>
      <div className="cart">
            <i className="fa-solid fa-cart-shopping"></i>
            <span className="cart-count">{selector}</span>
        </div>
    </div>
  )
}

export default AddToCart

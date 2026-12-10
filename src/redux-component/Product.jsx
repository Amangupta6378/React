import React from 'react'
import { useDispatch } from 'react-redux'
import { addItem, removeItem } from '../redux-toolkit/slice'

const Product = () => {

    const dispatch = useDispatch()
    return (
        <div>
            <div className="product-container">

                <div className="product-card">

                    <div className="product-image">
                        <span className="discount">25% OFF</span>

                        <img src="https://i.pinimg.com/736x/60/f0/65/60f065edd12ff4c9b7cc9482c5e3bcb9.jpg"
                            alt="Headphones" />
                    </div>

                    <div className="product-info">

                        <h3>Premium Headphones</h3>

                        <div className="rating">
                            <i className="fa-solid fa-star"></i>
                            <span>4.8 (120 Reviews)</span>
                        </div>

                        <div className="price">
                            <span className="new-price">₹1,499</span>
                            <span className="old-price">₹1,999</span>
                        </div>

                        <button className="cart-btn" onClick={()=>dispatch(addItem(1))}>
                            <i className="fa-solid fa-cart-shopping"></i>
                            Add to Cart
                        </button>
                        <button className="cart-btn" onClick={()=>dispatch(removeItem(1))} style={{marginTop:'10px', backgroundColor:'red'}}>
                            <i className="fa-solid fa-cart-shopping"></i>
                            Remove From Cart
                        </button>

                    </div>

                </div>

            </div>
        </div>
    )
}

export default Product

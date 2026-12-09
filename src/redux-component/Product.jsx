import React from 'react'

const Product = () => {
    return (
        <div>
            <div class="product-container">

                <div class="product-card">

                    <div class="product-image">
                        <span class="discount">25% OFF</span>

                        <img src="https://i.pinimg.com/736x/60/f0/65/60f065edd12ff4c9b7cc9482c5e3bcb9.jpg"
                            alt="Headphones" />
                    </div>

                    <div class="product-info">

                        <h3>Premium Headphones</h3>

                        <div class="rating">
                            <i class="fa-solid fa-star"></i>
                            <span>4.8 (120 Reviews)</span>
                        </div>

                        <div class="price">
                            <span class="new-price">₹1,499</span>
                            <span class="old-price">₹1,999</span>
                        </div>

                        <button class="cart-btn">
                            <i class="fa-solid fa-cart-shopping"></i>
                            Add to Cart
                        </button>

                    </div>

                </div>

            </div>
        </div>
    )
}

export default Product

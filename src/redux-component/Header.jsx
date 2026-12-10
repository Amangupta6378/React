import React from 'react'
import AddToCart from './AddToCart';

const Header = () => {
    return (
        <div>
            <header className="header">

                <div className="logo">
                    Shop<span>Ease.</span>
                </div>

                <nav className="navbar">
                    <a href="#">Home</a>
                    <a href="#">Shop</a>
                    <a href="#">Categories</a>
                    <a href="#">About</a>
                    <a href="#">Contact</a>
                </nav>

                

            <AddToCart />
            </header>

        </div>
    )
}

export default Header;

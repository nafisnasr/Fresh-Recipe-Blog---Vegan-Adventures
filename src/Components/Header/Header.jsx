import React from 'react'
import "./Header.css"

function Header() {
    return (
        <header className='header'>
            <div className="container">
                <div className="wrapper">
                    <h1 className='title'>Bite Me: A</h1>
                    <h1 className='title'>Daily Dose</h1>
                    <h1 className='title'>Of Vegan</h1>
                    <p className='text'>Join me as I munch my way through 365+ days of plant-based deliciousness. Expect questionable puns, unexpected recipes, and a whole lot of leafy greens.
                    </p>
                </div>
            </div>
        </header>
    )
}

export default Header
import React from 'react'
import "./Footer.css"
import { Link } from 'react-router-dom'

function Footer() {
    return (
        <footer className='footer'><div className="container">
            <img src="/products/9.png" alt="" className='img-bg-1' />
            <img src="/products/10.png" alt="" className='img-bg-2' />
            <div className="wrapper">
                <div className="img_box">
                    <img src="/products/5.png" alt="" className='img_text' />
                </div>
                <li><Link style={{color:"inherit !important", textDecoration:"none !important"}} to="/about">About</Link></li>
                <li>TikTok</li>
                <li>Instagram</li>

            </div>
        </div>
        </footer>
    )
}

export default Footer
import React from 'react'
import "./ProductDetails.css"
import ProductBox from "../../Modules/ProductBox/ProductBox"
import { Link } from 'react-router-dom'
import { GoArrowDownRight } from 'react-icons/go'

function ProductDetails() {
    return (
        <header className='product-header'>
            <div className="container">
                <div className="wrapper-1">
                    <img src="/product-detail-header.png"
                        alt=""
                        className='container-fluid' />
                    <div className="text-box">
                        <span className="product-id">Entry #01</span>
                        <h1 className='title'>BASIL-CALLY THE BEST PASTA</h1>
                        <span className="product-id">Feb 23rd, 2025</span>
                    </div>
                </div>
                <div className="wrapper-2">
                    <h2 className="title">INGREDIENTS</h2>
                    <ul>
                        <li>Olive Oil</li>
                        <li>Fresh Basil</li>
                        <li>Vegan Mozzarella</li>
                        <li>Salt</li>
                        <li>Pepper</li>
                        <li>Black vinegar</li>
                        <li>Tomatos</li>
                    </ul>
                </div>
                <div className="wrapper-3">
                    <h2 className="title">STEPS</h2>
                    <ol>
                        <li>In a bowl, combine the halved tomatoes, torn basil leaves, and vegan mozzarella.</li>
                        <li>Drizzle with olive oil and balsamic vinegar.</li>
                        <li>Vegan Mozzarella</li>
                        <li>Toss gently to combine.</li>
                        <li>Season with salt and pepper to taste.</li>
                    </ol>
                </div>
                <div className="suggestions row">
                    <div className="col-lg-6 col-md-5 col-11">
                        <div className='product_box'>
                            <div className="title_box">
                                <span>Entry</span>
                                <span>#03</span>
                            </div>
                            <img src="/products/3.png" alt="Pumkin soap" />
                            <div className="desc">
                                <span>Pumkin soap</span>
                                <span></span>
                            </div>
                            <Link to="/product-detail">
                                <GoArrowDownRight className='icon' />
                            </Link>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-5 col-11">
                        <div className='product_box'>
                            <div className="title_box">
                                <span>Entry</span>
                                <span>#05</span>
                            </div>
                            <img src="/products/1.png" alt="tomato basil pasta" />
                            <div className="desc">
                                <span>tomato basil pasta</span>
                                <span></span>
                            </div>
                            <Link to="/product-detail">
                                <GoArrowDownRight className='icon' />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default ProductDetails
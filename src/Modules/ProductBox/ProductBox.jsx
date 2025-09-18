import React from 'react'
import { GoArrowDownRight } from "react-icons/go";
import "./ProductBox.css"
import { Link } from 'react-router-dom';

function ProductBox({ name, desc, id, img }) {
    return (
        <div className="col-lg-4 col-md-5 col-11">
            <div className='product_box'>
                <div className="title_box">
                    <span>Entry</span>
                    <span>#0{id}</span>
                </div>
                <img src={img} alt={name} />
                <div className="desc">
                    <span>{name}</span>
                    <span>{desc}</span>
                </div>
                <Link to="/product-details">
                    <GoArrowDownRight className='icon' />
                </Link>
            </div>
        </div>
    )
}

export default ProductBox
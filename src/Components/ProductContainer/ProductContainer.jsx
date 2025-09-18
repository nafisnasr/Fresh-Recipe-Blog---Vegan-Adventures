import React, { useState } from 'react'
import "./ProductContainer.css"
import ProductBox from '../../Modules/ProductBox/ProductBox'
import allProducts from '../../data'

function ProductContainer() {
    const [products, setProducts] = useState(allProducts)
    return (
        <div className='product_container'>
            <div className="contianer">
                <div className="title-box">
                    <h2>Lettuce Begin!</h2>
                    <p>Check out my daily vegan recipes.</p>
                </div>
                <div className="wrapper row">
                    {products.map(item => (
                        <ProductBox {...item} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default ProductContainer
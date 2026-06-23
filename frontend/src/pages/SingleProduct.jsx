import React, { useEffect, useState } from 'react'
import Breadcrums from '../components/Breadcrums'
import ProductImg from '../components/ProductImg'
import ProductDesc from '../components/ProductDesc'
import { useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'

/**
 * SingleProduct.jsx
 *
 * This page displays detailed information about a single product, including
 * images, description, price, and an "Add to Cart" button. It fetches the
 * product data based on the :id URL parameter.
 */
const SingleProduct = () => {
  const params = useParams()
  const productId = params.id
  const { products } = useSelector((store) => store.product)
  const product = products.find((item) => item._id === productId)

  if (!product) {
    return <div className='pt-20 py-10 max-w-7xl mx-auto'>Loading product...</div>
  }

  const productImg = product.productImg
  return (
    <div className='pt-20 py-10 max-w-7xl mx-auto' >
      <Breadcrums product={product} />
      <div className='mt-10 grid grid-cols-2 items-start'>
        <ProductImg images={productImg} />
        <ProductDesc product={product} />
      </div>
    </div>
  )
}

export default SingleProduct
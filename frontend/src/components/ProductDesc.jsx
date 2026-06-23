import React from 'react'
import { Input } from './ui/input'
import { Button } from './ui/button'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { setCart } from '@/redux/productSlice'
import { toast } from 'sonner'


const ProductDesc = ({product}) => {
  const accessToken = localStorage.getItem('accessToken')
  const dispatch = useDispatch()
  const addToCart = async(productId) => {
    try {
      const res = await axios.post('http://localhost:8000/api/v1/cart/add', {productId}, {
        headers: {
          'Authorization': `Bearer ${accessToken}`
        }
      })
      if(res.data.success){
        toast.success('Product added to cart')
        dispatch(setCart(res.data.cart))
      }
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className='flex flex-col gap-4'>
      <h1 className=' text-gray-800 text-4xl font-bold'>{product.productName}</h1>
      <p className='text-gray-800'> {product.category} | {product.brand}</p>
      <p className='text-pink-500 font-bold text-2xl'>${product.productPrice}</p>
      <p className='line-clamp-12 text-muted-foreground'>{product.productDesc}</p>
      <div classname ='flex-gap-2  itmes-center w-[300p]'>
          <p className='text-gray-800 font-semibold'> Quantity : </p>
          <Input type ="number" className='w-14' defaultValue={1} />

      </div>
      
      <Button onClick={() => addToCart(product._id)} className='bg-pink-600 w-max'>Add to Cart</Button>
        
    </div>
  )
}

export default ProductDesc
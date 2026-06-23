/**
 * Home.jsx
 *
 * The landing page of the application. It composes the Hero and Features
 * components to showcase the product offering and core value propositions.
 */
import { Features } from '@/components/Features'
import { Hero } from '@/components/Hero'
import Carousel from '@/components/Carousel'

// Sample slide data for product showcase
// const slides = [
//   {
//     title: 'Fresh Apples',
//     description: 'Crisp, juicy, and sourced locally.',
//     image: '/images/slide1.jpg',
//   },
//   {
//     title: 'Organic Bananas',
//     description: 'Rich in potassium, perfect for smoothies.',
//     image: '/images/slide2.jpg',
//   },
//   {
//     title: 'Exotic Mangoes',
//     description: 'Sweet taste of the tropics.',
//     image: '/images/slide3.jpg',
//   },
// ];

import React from 'react'

const Home = () => {
  return (
    <div>
        {/* <Carousel slides={slides} /> */}
        <Hero />
        <Features />
    </div>
  )
}

export default Home

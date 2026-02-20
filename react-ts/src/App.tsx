import { useState } from 'react'
import './App.css'
import type { Iproduct } from './interface/product.interface'
import Product from './component/Product';

function App() {

  const [products]  =useState<Iproduct[]>([
    { id: 1, name: 'Product 1', price: 10.99 },
    { id: 2, name: 'Product 2', price: 19.99, description: 'This is product 2' },
    { id: 3, name: 'Product 3', price: 5.99 }
  ]);

  return (
    <>
      {products?.map((item) => <Product key={item.id} product ={item} handleclick={(id) => console.log("Add to cart product ID:", id)} />)}
    </>
  )
}

export default App

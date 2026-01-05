import React, {useState, useEffect} from 'react'
import axios from 'axios';
import './Products.css'
import ProductCard from './card/ProductCard';
export default function Products() {
  let url = "https://dummyjson.com/products";
  const [productsList, setProductsList]= useState([]);
  useEffect((event) =>{
    axios.get(url).then((res)=> setProductsList(res.data.products)).catch((error)=> console.log(error));
  }, [])
  return (  
    <div className='productsList-container'>
      {
        productsList && productsList.map((item, index)=>(
          <ProductCard key={index} product={item}>
            <button type="button">View</button>
          </ProductCard>
        ))
      }
    </div>
  )
}

import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import axios from 'axios'
import './App.css'
import Navbar from './Components/Navbar.jsx'
import HomeContent from './Components/HomeContent.jsx'
import Watches from './Components/Watches.jsx'
import Shoes from './Components/Shoes.jsx'
import Mens from './Components/Mens.jsx'
import Womens from './Components/Womens.jsx'
import Jewels from './Components/Jewels.jsx'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Bags from './Components/Bags.jsx'
import Perfumes from './Components/Perfumes.jsx'
import Glasses from './Components/Glasses.jsx'
import Cart from './Components/Cart.jsx' 
import Wishlist from './Components/Wishlist.jsx'
import Product_details from './Components/Product_details.jsx'
import Search from './Components/Search.jsx'

function App() {
  const [cart,setcart] = useState([])
  const [wishitem, setwishitem] = useState([])
  const [products,setproducts] = useState([])

  /* Bag Items */
  useEffect(() => {
      axios.get("https://dummyjson.com/products/category/womens-bags")
      .then((response) => {
          setproducts(prev => [...prev, ...response.data.products]);
          console.log(response)
      })
      .catch((err) => {
          console.log(err)
      })
  },[])

  /*Perfumes*/
  useEffect(() => {
      axios.get("https://dummyjson.com/products/category/fragrances")
      .then((response) => {
          setproducts(prev => [...prev, ...response.data.products]);
          console.log(response)
      })
      .catch((err) => {
          console.log(err)
      })
  },[])

  /*Womens_wear*/
  useEffect(() => {
      axios.get("https://dummyjson.com/products/category/womens-dresses")
      .then((response) => {
          setproducts(prev => [...prev, ...response.data.products]);
          console.log(response)
      })
      .catch((err) => {
          console.log(err)
      })
  },[])

  /*Mens Wear*/
  useEffect(() => {
      axios.get("https://dummyjson.com/products/category/mens-shirts")
      .then((response) => {
          setproducts(prev => [...prev, ...response.data.products]);
          console.log(response)
      })
      .catch((err) => {
          console.log(err)
      })
  },[])

  /*Men Watches*/
  useEffect(() => {
      axios.get("https://dummyjson.com/products/category/womens-watches")
      .then((response) => {
          setproducts(prev => [...prev, ...response.data.products]);
          console.log(response)
      })
      .catch((err) => {
          console.log(err)
      })
  },[])

  /*Women Watches*/
  useEffect(() => {
      axios.get("https://dummyjson.com/products/category/mens-watches")
      .then((response) => {
          setproducts(prev => [...prev, ...response.data.products]);
          console.log(response)
      })
      .catch((err) => {
          console.log(err)
      })
  },[])

  /*Men shoes*/
  useEffect(() => {
      axios.get("https://dummyjson.com/products/category/mens-shoes")
      .then((response) => {
          setproducts(prev => [...prev, ...response.data.products]);
          console.log(response)
      })
      .catch((err) => {
          console.log(err)
      })
  },[])

  
  /*Women Shoes*/
  useEffect(() => {
      axios.get("https://dummyjson.com/products/category/womens-shoes")
      .then((response) => {
          setproducts(prev => [...prev, ...response.data.products]);
          console.log(response)
      })
      .catch((err) => {
          console.log(err)
      })
  },[])

  /*Women Jewellary*/
  useEffect(() => {
      axios.get("https://dummyjson.com/products/category/womens-jewellery")
      .then((response) => {
          setproducts(prev => [...prev, ...response.data.products]);
          console.log(response)
      })
      .catch((err) => {
          console.log(err)
      })
  },[])


  function addtocart(item){
    const updated = [...cart,item]
    setcart(updated)
  }

  function addwishlist(item){
    const updated = [...wishitem,item]
    setwishitem(updated)
  }

  const deleteitem = (id) => {
    setcart(cart => cart.filter(c => c.id !== id))
  }

  const deletewishitem = (id) => {
    setwishitem(wishitem => wishitem.filter(w => w.id !== id))
  }

  const placeorder = (item) => {
    setcart(prev => {
      return prev.map(previtem => {
        return previtem.id === item.id 
        ? { ...previtem, stock: previtem.stock - 1 }
        : previtem;
      });
    });
  };



  return (
    <>
     <BrowserRouter>
      <Navbar />
      <Routes>
        <Route 
        path='/'
        element = {
          <>
          <HomeContent />
          </>
        } />

        <Route 
        path='/watches'
        element = {
          <>
          <Watches />
          </>
        }/>

        <Route
        path='/shoes'
        element ={
          <>
           <Shoes />
          </>
        } />

        <Route
        path='/menswear'
        element ={
          <>
           <Mens />
          </>
        } />
        <Route
        path='/womenswear'
        element ={
          <>
           <Womens />
          </>
        } />

        <Route 
        path='/jewels'
        element ={
          <>
          <Jewels />
          </>
        }
        />
        <Route 
        path='/bags'
        element ={
          <>
          <Bags />
          </>
        }
        />
        <Route 
        path='/perfumes'
        element ={
          <>
          <Perfumes />
          </>
        }
        />
        <Route 
        path='/glasses'
        element ={
         <>
           <Glasses />
         </>
        }
        />

        <Route 
        path='/products/:id'
        element = {
          <Product_details addtocart = {addtocart} cart = {cart} addwishlist = {addwishlist} wishitem = {wishitem}/>
        }
        />

        <Route
        path='/cart'
        element = {
          <>
            <Cart cart = {cart} deleteitem = {deleteitem} placeorder = {placeorder} />
          </>
        }
        />

        <Route
        path='/wishlist'
        element = {
          <>
            <Wishlist wishitem = {wishitem} addtocart = {addtocart} deletewishitem = {deletewishitem}/>
          </>
        }
        />
        <Route
        path='/search'
        element = {
          <>
            <Search products={products} />
          </>
        } />
      </Routes>
     </BrowserRouter>
    </>
  )
}

export default App

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import Home from './Component/Home/Home.jsx'
import Products from './Component/Products/Products.jsx'
import About from './Component/About/About.jsx'
import Contactus from './Component/Contact us/Contact us .jsx'
import Category from './Component/Category/Category.jsx'

const Router=createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<App />} >
      <Route path='' element={<Home />} />
      <Route path='products' element={<Products/>} />
      <Route path='about' element={<About />} />
      <Route path='contactus' element={<Contactus />} />
      <Route path='category/:id' element={<Category />} />

    </Route>
  )
)
createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={Router} />
  </StrictMode>
)

import React from "react"
import search from "../assets/svg/icons8-search.svg"
import bag from "../assets/svg/icons8-shopping-bag-48.png"
import cart from "../assets/svg/icons8-shopping-cart-30.png"


const Header = () => {
  return (
     <div>
      <div className="flex justify-between ">
      <h1 className="py-2 px-4 "><b>TiendaModa</b>  </h1> 

        <div className="py-2 px-4 justify-between">
      <a className="py-2 px-4"
      href="#" >
       <b>Inicio</b> 
      </a>

      <a className="py-2 px-4"
      href="#" >
        <b>Hombre</b> 
      </a>

      <a className="py-2 px-4"
      href="#" >
        <b>Mujer</b> 
      </a>

      <a className="py-2 px-4"
      href="#" >
        <b>Ofertas</b> 
      </a>
    </div>
      <a href="#">

      <figure className="py-2 px-4">
        <img className="w-5" src={search}/>
      </figure>
      </a>
      
      <a href="#">
        <figure className="py-2 px-4">
        <img className="w-5" src={bag} />
      </figure>
      </a>

     <a href="#">
         <figure className="py-2 px-4">
        <img className="w-5" src={cart} />
      </figure>
     </a>
     
      </div>

      <div className="bg-[url('./assets/fashion.jpg')] bg-cover h-screen mb-10">
        <div className="  text-red-400 text-7xl px-5 py-30 font-bold ">
            <h1>Moda Casual</h1>
            <h1>para Todos</h1>

        </div> 
        <div className="ml-30">
        <button className="  bg-blue-700 p-2 px-2"  >
          <a href="#" className="text-white">Compra Ahora</a> 
            </button>
        </div>
      </div>
    </div>
  )
}

export default Header

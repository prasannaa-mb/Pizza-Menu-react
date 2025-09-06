import React from "react"
import ReactDOM from "react-dom/client"
import "./index.css";


const pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: "pizzas/focaccia.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "pizzas/margherita.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "pizzas/prosciutto.jpg",
    soldOut: false,
  },
];


function App(){
    return <div className="container">
        <Header />
        <Menu />
        <Footer />
    </div>
}

function Header(){
    return <h1 className="header">Fast Pizza Company</h1>

}

function Menu(){
    return (
        <main className="menu">
            <ul className="pizzas">
                {pizzaData.map((pizza)=>
                <Pizza pizzaObj = {pizza} key = {pizza.name} />)}

            </ul>
            
        </main>
    )

}


function Pizza(props){
    return <li className="pizza">
        <img src= {props.pizzaObj.photoName} alt={props.pizzaObj.name}></img>
        <div>
            <h3>{props.pizzaObj.name}</h3>
            <p>{props.pizzaObj.ingredients}</p>
        </div>
        

    </li>
    
}


function Footer(){
   
    const closeHour = 22
    
    return (
        <footer className="footer">{(
            <div className="order">
                <p>We are open until {closeHour}:00 </p>
                <button className="btn">Order</button>

            </div>
        )}</footer>
    )

}



const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(<App />)
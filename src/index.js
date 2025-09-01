import React from "react"
import ReactDOM from "react-dom/client"
import "./index.css";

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
            <h2>Our Menu</h2>
            <Pizza/>
            <Pizza/>
            <Pizza/>

        </main>
    )

}

function Footer(){
    const hour = new Date().getHours()
    const openHour = 12 
    const closeHour = 22
    if (hour>=openHour && hour<=closeHour){
        alert("We are Currently Open Now")
    }
    else{
        alert("Sorry,We are Closed ")
    }
    return (
        <footer className="footer">{new Date().toLocaleDateString()} We are Currently Open..!</footer>
    )

}


function Pizza(){
    return <div>
        <img src="pizzas/focaccia.jpg" alt="focaccia"></img>
        <h3>Pizza</h3>
        <p>Tomato, mozarella, spinach, and ricotta cheese</p>

    </div>
    
}

const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(<App />)
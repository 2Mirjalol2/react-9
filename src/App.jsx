// import React, { useEffect, useState } from "react";
// import './App.css';
// import axios from "axios";

// function App() {
//   const [meals, setMeals] = useState([]);
//   const [cart, setCart] = useState([]);
//   const [showCart, setShowCart] = useState(false);
//   const [message, setMessage] = useState("");

//   useEffect(() => {
//     axios.get("https://www.themealdb.com/api/json/v1/1/categories.php")
//       .then(res => {
//         const mealsWithPrice = res.data.categories.map(meal => ({
//           ...meal,
//           price: Math.floor(Math.random() * 90000) + 10000
//         }));
//         setMeals(mealsWithPrice);
//       });
//   }, []);

//   function addToCart(meal) {
//     setCart([...cart, meal]);
//     setMessage(meal.strCategory + " korzinkaga qo'shildi");
//     setTimeout(() => setMessage(""), 2000);
//   }

//   return (
//     <div>
      


//       <img
//         src="https://cdn-icons-png.flaticon.com/512/263/263142.png"
//         alt="Korzinka"
//         className="cart-icon"
//         onClick={() => setShowCart(!showCart)}
//       />

//       {showCart && (
//         <div className="cart">
//           <h3>Korzina</h3>
//           {cart.length === 0 && <p>Korzina bo'sh</p>}
//           {cart.map((item, i) => (
//             <div key={i} className="cart-item">
//               <img src={item.strCategoryThumb} alt={item.strCategory} />
//               <div>
//                 <p>{item.strCategory}</p>
//                 <p>{item.price.toLocaleString()} so’m</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}

//       <div className="meals">
//         {meals.map((meal, i) => (
//           <div key={i} className="meal-card">
//             <img src={meal.strCategoryThumb} alt={meal.strCategory} />
//             <h2>{meal.strCategory}</h2>
//             <p>{meal.strCategoryDescription.slice(0, 50)}...</p>
//             <p><b>Narx:</b> {meal.price.toLocaleString()} so’m</p>
//             <button onClick={() => addToCart(meal)}>Korzinkaga qo'shish</button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default App;
 
// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import './App.css';

// const App = () => {
//   const [movies, setMovies] = useState([]);

//   useEffect(() => {
//     axios.get(`https://www.omdbapi.com/?s=kung+fu+panda&plot=full&apikey=d6efaeb9`)
//       .then(res => {
//         setMovies(res.data.Search || []);
//       });
//   }, []);

//   return (
//     <div>
//       <div className="search-bar">
//         <input
//           type="text"
//           placeholder="..."
//         />
//         <button>Qidirish</button>
//       </div>

//       <div className="movies-container">
//         {movies.map((movie, index) => (
//           <div className="movie-card" key={index}>
//             <h1>{movie.Title}</h1>
//             <img src={movie.Poster} alt={movie.Title} />
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default App;



// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import './App.css';

// function App() {
//   const [products, setProducts] = useState([]);
//   const [cart, setCart] = useState([]);
//   const [showCart, setShowCart] = useState(false);

//   useEffect(() => {
//     axios.get('https://fakestoreapi.com/products')
//       .then(res => setProducts(res.data));
//   }, []);

//   const addToCart = (product) => {
//     setCart([...cart, product]);
//   };

//   return (
//     <div className="app-container">
//       <button className="cart-button" onClick={() => setShowCart(!showCart)}>
//         Savat ({cart.length})
//       </button>

//       {showCart && (
//         <div className="cart-modal">
//           <h3 className="cart-title">Savat</h3>
//           {!cart.length ? (
//             <p className="empty-cart">Savat bo'sh</p>
//           ) : (
//             cart.map((item, i) => (
//               <div className="cart-item" key={i}>
//                 <img src={item.image} alt={item.title} />
//                 <div className="cart-item-info">
//                   <p className="cart-item-title">{item.title}</p>
//                   <p className="cart-item-price">${item.price}</p>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>
//       )}

//       <div className="products-grid">
//         {products.map(product => (
//           <div className="product-card" key={product.id}>
//             <img className="product-image" src={product.image} alt={product.title} />
//             <h4 className="product-title">{product.title}</h4>
//             <p className="product-price">${product.price}</p>
//             <button 
//               className="add-to-cart-btn"
//               onClick={() => addToCart(product)}
//             >
//               Savatga qo'shish
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default App;

import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import MoviesPage from "./pages/MoviesPage";
import StorePage from "./pages/StorePage";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="navbar">
        <Link to="/movies">1-api</Link>
        <Link to="/store">2-api</Link>
      </div>

      <Routes>
        <Route path="/movies" element={<MoviesPage />} />
        <Route path="/store" element={<StorePage />} />
      </Routes>
    </Router>
  );
}

export default App;

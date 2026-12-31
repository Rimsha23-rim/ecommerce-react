import { useState } from "react";
import "./App.css";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import ClothingProducts from "./components/ClothingProducts";
import BestSelling from "./components/BestSelling";
import Footer from "./components/Footer";

function App() {

  const [cartItems, setCartItems] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [cartOpen, setCartOpen] = useState(false);

  function addToCart(product) {

    const existing = cartItems.find(
      (item) => item.name === product.name
    );

    if (existing) {
      setCartItems(cartItems.map((item) =>
        item.name === product.name
          ? {
            ...item,
            quantity: item.quantity + product.quantity
          }
          : item
      ));
    } else {
      setCartItems([...cartItems, product]);
    }
  }

  function increaseQuantity(name) {
    setCartItems(cartItems.map((item) =>
      item.name === name
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ));
  }

  function decreaseQuantity(name) {
    setCartItems(cartItems.map((item) =>
      item.name === name
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ).filter((item) => item.quantity > 0)
    );
  }

  function removeItem(name) {
    setCartItems(cartItems.filter(
      (item) => item.name !== name
    ));
  }

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity, 0
  );

  const totalPrice = cartItems.reduce(
    (total, item) => total + Number(item.price) * item.quantity, 0
  );

  return (
    <div>
      <Header
        cartCount={totalItems}
        searchText={searchText}
        onSearch={setSearchText}
        onCartClick={() => setCartOpen(true)}
      />

      <Hero />
      <Categories />
      <ClothingProducts onAdd={addToCart} />
      <BestSelling onAdd={addToCart} />

      {cartOpen && (
        <div className="cart-overlay">
          <div className="cart-panel">
            <div className="cart-heading">
              <h1>CART</h1>

              <button onClick={() => setCartOpen(false)}>
                ×
              </button>
            </div>

            <div className="cart-items">
              {cartItems.length === 0 ? (
                <p>Your cart is empty!</p>
              ) : (

                cartItems.map((item) => (
                  <div className="cart-item" key={item.name}>
                    <img src={item.image} alt={item.name} />

                    <div className="cart-details">
                      <h2>{item.name}</h2>

                      <p>Type: {item.description}</p>

                      <div className="cart-quantity">

                        <button onClick={() =>
                          decreaseQuantity(item.name)
                        }>
                          −
                        </button>

                        <span>{item.quantity}</span>

                        <button onClick={() =>
                          increaseQuantity(item.name)
                        }>
                          +
                        </button>

                      </div>

                      <h3>
                        Rs. {(Number(item.price) * item.quantity).toLocaleString()}
                      </h3>

                      <button onClick={() =>
                        removeItem(item.name)
                      }> Remove
                      </button>
                    </div>
                  </div>
                ))
              )}

            </div>

            <div className="cart-bottom">

              <div className="subtotal">
                <h3>SUBTOTAL</h3>
                <h2>Rs. {totalPrice.toLocaleString()}</h2>
              </div>

              <button className="checkout">
                CHECK OUT
              </button>

            </div>
          </div>
        </div>

      )}

      <Footer />

    </div>
  );
}

export default App;
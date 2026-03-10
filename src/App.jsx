import { BrowserRouter, Routes, Route } from "react-router-dom";
import React, { useState, useEffect } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import { NavLink } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Gallery from "./pages/Gallery";
import Auth from "./pages/Auth";
import Auctions from "./pages/Auctions";
import Feedback from "./pages/Feedback";
import Sitemap from "./pages/Sitemap";
import Ticker from "./components/Ticker";
import ProductDetailWrapper from "./pages/ProductDetailWrapper";
import Shop from "./pages/Shop";
import CheckoutPage from "./pages/CheckoutPage";

function App() {
  const [firstName, setFirstName] = useState("");
  const [showAuth, setShowAuth] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPrompt(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleNameSubmit = (e) => {
    e.preventDefault();
    const value = e.target.elements.firstName.value.trim();
    if (value) {
      setFirstName(value);
      setShowPrompt(false);
    }
  };

  const tickerMessages = [
    "Welcome to BidSpeed! Enjoy seamless online auctions.",
    "New: Antique Collection Auction starts July 5th!",
    "Sign up now to participate in live bidding.",
    "Contact support for any assistance.",
  ];

  return (
    <>
      <BrowserRouter>
        <NavLink to="/home" className="navbar-link">
          Home
        </NavLink>
        <Navbar onAuthClick={() => setShowAuth(true)} firstName={firstName} />
        <Ticker messages={tickerMessages} />
        <Routes>
          <Route path="/" element={<Home firstName={firstName} />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/auctions" element={<Auctions />} />
          <Route path="/sitemap" element={<Sitemap />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/shops" element={<Shop />} />

          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetailWrapper />} />

          <Route
            path="/register"
            element={<Auth onClose={() => setShowAuth(false)} />}
          />
          <Route
            path="/contact"
            element={
              <h1 style={{ textAlign: "center", marginTop: "20px" }}>
                Contact Us page is under construction.
              </h1>
            }
          />
          <Route path="*" element={<h1>404 Not Found</h1>} />
          <Route path="/product/:id" element={<ProductDetailWrapper />} />
          <Route path="/checkout" element={<  CheckoutPage />}/>
        </Routes>
      </BrowserRouter>
      {showAuth && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 1050,
            background: "rgba(0,0,0,0.35)",
            minHeight: "100vh",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "center",
            paddingTop: "60px",
          }}
        >
          <div style={{ minWidth: 350, maxWidth: 420, width: "100%" }}>
            <Auth onClose={() => setShowAuth(false)} />
          </div>
        </div>
      )}
    </>
  );
}

export default App;

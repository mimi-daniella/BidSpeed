import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
// import "./CheckoutPage.css"; // Add this line if you're using a separate CSS file

const paymentLogos = {
  visa: "https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg",
  mastercard:
    "https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg",
  paypal: "https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg",
  bankTransfer:
    "https://upload.wikimedia.org/wikipedia/commons/5/5a/Bank_icon.svg",
  stripe:
    "https://upload.wikimedia.org/wikipedia/commons/3/3f/Stripe_Logo%2C_revised_2016.svg",
};

const CheckoutPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const checkoutData = location.state;

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    paymentMethod: "creditCard",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  });

  useEffect(() => {
    if (!checkoutData) {
      navigate("/", { replace: true });
    }
  }, [checkoutData, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Order confirmed:", { ...form, ...checkoutData });
    alert("Thank you for your purchase!");
    navigate("/");
  };

  if (!checkoutData) return null;

  const { product, bidAmount, quantity } = checkoutData;

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4 fw-bold">Checkout</h2>
      <div className="row g-4">
        {/* Billing Form */}
        <div className="col-md-6">
          <form
            onSubmit={handleSubmit}
            className="border p-4 rounded shadow-sm bg-white"
          >
            <h5 className="mb-3 fw-bold">Billing Information</h5>
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input
                name="name"
                type="text"
                className="form-control"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <input
                name="email"
                type="email"
                className="form-control"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Shipping Address</label>
              <textarea
                name="address"
                className="form-control"
                rows="3"
                value={form.address}
                onChange={handleChange}
                required
              />
            </div>

            <h5 className="mt-4 mb-3 fw-bold">Payment Method</h5>

            <div className="d-flex gap-3 mb-3">
              {Object.entries(paymentLogos).map(([key, url]) => (
                <img
                  key={key}
                  src={url}
                  alt={`${key} logo`}
                  style={{
                    height: 40,
                    opacity: form.paymentMethod === key ? 1 : 0.5,
                    cursor: "pointer",
                    border:
                      form.paymentMethod === key
                        ? "2px solid #0d6efd"
                        : "2px solid transparent",
                    borderRadius: 6,
                    padding: 4,
                    transition: "opacity 0.3s, border 0.3s",
                  }}
                  onClick={() => setForm({ ...form, paymentMethod: key })}
                />
              ))}
            </div>

            <select
              name="paymentMethod"
              className="form-select mb-3"
              value={form.paymentMethod}
              onChange={handleChange}
            >
              <option value="creditCard">Credit Card</option>
              <option value="mastercard">Mastercard</option>
              <option value="paypal">PayPal</option>
              <option value="bankTransfer">Bank Transfer</option>
              <option value="stripe">Stripe</option>
              <option value="visa">Visa</option>
            </select>

            {form.paymentMethod === "creditCard" && (
              <>
                <div className="mb-3">
                  <label className="form-label">Card Number</label>
                  <input
                    name="cardNumber"
                    type="text"
                    className="form-control"
                    value={form.cardNumber}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="row">
                  <div className="col">
                    <label className="form-label">Expiry Date</label>
                    <input
                      name="expiryDate"
                      type="text"
                      className="form-control"
                      placeholder="MM/YY"
                      value={form.expiryDate}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col">
                    <label className="form-label">CVV</label>
                    <input
                      name="cvv"
                      type="text"
                      className="form-control"
                      value={form.cvv}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </>
            )}

            <button type="submit" className="btn btn-primary w-100 mt-4">
              Confirm Purchase
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="col-md-6">
          <div className="border p-4 rounded shadow-sm bg-white">
            <h5 className="mb-3 fw-bold">Order Summary</h5>
            <table className="table table-bordered align-middle">
              <thead className="table-light">
                <tr>
                  <th>Item</th>
                  <th>Quantity</th>
                  <th>Unit Price</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{product.title}</td>
                  <td>{quantity}</td>
                  <td>₦{bidAmount.toLocaleString()}</td>
                  <td>₦{(bidAmount * quantity).toLocaleString()}</td>
                </tr>
                <tr>
                  <th colSpan="3">Shipping</th>
                  <td>{product.shippingDetails}</td>
                </tr>
              </tbody>
            </table>

            {/* Available Payment Methods Slider */}
            <div className="mt-4">
              <h6 className="fw-bold mb-2">Available Payment Methods</h6>
              <div
                className="overflow-hidden"
                style={{
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  padding: "8px",
                }}
              >
                <div
                  className="d-flex gap-4"
                  style={{
                    animation: "scrollLogos 20s linear infinite",
                    width: "max-content",
                  }}
                >
                  {Object.entries(paymentLogos).map(([key, url]) => (
                    <div
                      key={key}
                      className="text-center"
                      style={{ minWidth: 80 }}
                    >
                      <img
                        src={url}
                        alt={`${key} logo`}
                        style={{
                          height: 40,
                          objectFit: "contain",
                          marginBottom: 4,
                          borderRadius: 4,
                        }}
                      />
                      <small className="text-muted text-capitalize">
                        {key}
                      </small>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;

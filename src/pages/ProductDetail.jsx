import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Modal } from "bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function ProductDetail({ product }) {
  const [yourOffer, setYourOffer] = useState("");
  const [yourMessage, setYourMessage] = useState("");
  const [feedback, setFeedback] = useState("");
  const [bidHistory, setBidHistory] = useState(product.bidHistory || []);
  const navigate = useNavigate();

  const winningBid =
    bidHistory.length > 0 ? bidHistory[bidHistory.length - 1] : null;

  useEffect(() => {
    if (feedback.startsWith("✅")) {
      const toast = document.getElementById("bidToast");
      if (toast) {
        toast.classList.add("show");
        setTimeout(() => toast.classList.remove("show"), 3000);
      }
    }
  }, [feedback]);

  const handleSendOffer = () => {
    const offerAmount = parseInt(yourOffer);

    if (!offerAmount || offerAmount < product.startingBid) {
      setFeedback(
        `Your offer must be at least ₦${product.startingBid.toLocaleString()}`
      );
      return;
    }

    // if (!yourMessage.trim()) {
    //   setFeedback("Please include a message to the seller.");
    //   return;
    // }

    const newBid = {
      user: "Daniella",
      amount: offerAmount,
      time: new Date().toISOString(),
    };

    const updatedHistory = [...bidHistory, newBid];
    setBidHistory(updatedHistory);
    setFeedback("✅ Your offer has been sent!");
    setYourOffer("");
    setYourMessage("");

    const previousHighest = Math.max(
      ...bidHistory.map((b) => b.amount),
      product.startingBid
    );
    if (offerAmount > previousHighest) {
      const modalElement = document.getElementById("checkoutModal");
      if (modalElement) {
        const modal = new Modal(modalElement);
        modal.show();
      }
    }
  };

  const handleConfirmPurchase = () => {
    const modalElement = document.getElementById("checkoutModal");
    const modal = Modal.getInstance(modalElement);
    if (modal) modal.hide();

    // Pass the current offer and product data via React Router state
    navigate("/checkout", {
      state: {
        product,
        bidAmount: parseInt(yourOffer),
        quantity: 1,
      },
    });
  };

  if (!product) {
    return <div className="text-center mt-5">Product not found</div>;
  }

  return (
    <div className="container py-5">
      <div className="row">
        {/* Left Column */}
        <div className="col-md-6">
          <img
            src={product.image}
            alt={product.title}
            className="img-fluid mb-4 rounded"
            style={{ maxHeight: 350, objectFit: "cover" }}
          />
          {bidHistory.length > 0 && (
            <div>
              <h5 className="fw-bold">Bid History</h5>
              <ul className="list-group">
                {bidHistory.map((bid, index) => (
                  <li
                    key={index}
                    className="list-group-item d-flex justify-content-between"
                  >
                    <span>{bid.user}</span>
                    <span>₦{bid.amount.toLocaleString()}</span>
                    <span>{new Date(bid.time).toLocaleString()}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right Column */}
        <div className="col-md-6">
          <h1 className="fw-bold">{product.title}</h1>
          <h4 className="text-dark fw-bold">{product.price}</h4>
          <p className="text-muted">{product.description || product.desc}</p>

          <h5 className="text-success">
            Current Bid: ₦{product.currentBid.toLocaleString()}
          </h5>
          <p className="text-muted">
            Starting Bid: ₦{product.startingBid.toLocaleString()}
          </p>
          <p className="text-danger">
            Auction Ends: {new Date(product.auctionEndTime).toLocaleString()}
          </p>

          <div className="mt-4">
            <label className="form-label fw-bold">Set Your Price</label>
            <input
              type="number"
              className="form-control"
              placeholder={`Minimum ₦${product.startingBid.toLocaleString()}`}
              value={yourOffer}
              onChange={(e) => setYourOffer(e.target.value)}
              style={{ borderColor: "#ff7f50" }}
            />
          </div>

          {product.sellerName && (
            <div className="mt-4">
              <label className="form-label fw-bold">Message Seller</label>
              <textarea
                className="form-control"
                rows="4"
                placeholder="Write a message to the seller..."
                value={yourMessage}
                onChange={(e) => setYourMessage(e.target.value)}
                style={{ borderColor: "#ff7f50" }}
              ></textarea>
            </div>
          )}

          {feedback && (
            <div className="mt-3 text-danger fw-semibold">{feedback}</div>
          )}

          <div className="mt-3 text-end">
            <button
              className="btn"
              style={{
                backgroundColor: "#ff7f50",
                color: "#fff",
                fontWeight: "bold",
              }}
              onClick={handleSendOffer}
            >
              Send Offer
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      <div
        className="modal fade"
        id="checkoutModal"
        tabIndex="-1"
        aria-labelledby="checkoutModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div
            className="modal-content"
            style={{ backgroundColor: "#fffaf5", borderRadius: "12px" }}
          >
            <div
              className="modal-header"
              style={{
                backgroundColor: "#f5f5f5",
                borderBottom: "1px solid #ddd",
              }}
            >
              <h5 className="modal-title fw-bold" id="checkoutModalLabel">
                🎉 Bid Won!
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body" style={{ color: "#444" }}>
              <p className="fw-semibold">
                Daniella, your bid has won. You can now proceed to checkout.
              </p>
              <p>
                <strong>Item:</strong> {product.title}
              </p>
              <p>
                <strong>Your Winning Bid:</strong> ₦{yourOffer}
              </p>
              <p>
                <strong>Shipping:</strong> {product.shippingDetails}
              </p>
            </div>
            <div
              className="modal-footer"
              style={{ borderTop: "1px solid #ddd" }}
            >
              <button
                className="btn"
                style={{
                  backgroundColor: "#ff7f50",
                  color: "#fff",
                  fontWeight: "bold",
                }}
                onClick={handleConfirmPurchase}
              >
                Confirm Purchase
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;

import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import sponsored from "./sponsored.json";
import sponsored1 from "../assets/sponsored1.jpg";
import sponsored2 from "../assets/sponsored2.jpg";
import sponsored3 from "../assets/sponsored3.jpg";
import sponsored4 from "../assets/sponsored4.jpg";

const imageMap = {
  "/assets/sponsored1.jpg": sponsored1,
  "/assets/sponsored2.jpg": sponsored2,
  "/assets/sponsored3.jpg": sponsored3,
  "/assets/sponsored4.jpg": sponsored4,
};

const demoShops = sponsored.map((shop, idx) => ({
  ...shop,
  image: imageMap[shop.image] || shop.image,
  id: shop.id || idx + 1,
}));

function Shop() {
  return (
    <div className="container py-5">
      <h1 className="text-center fw-bold mb-4" style={{ color: "#11998e" }}>
        BidSpeed Seller Shops
      </h1>
      <div className="row g-4">
        {demoShops.map((shop) => (
          <div key={shop.id} className="col-md-6 col-lg-4">
            <div className="card h-100 shadow-sm border-0">
              <img
                src={shop.image}
                alt={shop.name}
                className="card-img-top"
                style={{
                  height: "220px",
                  objectFit: "cover",
                  borderRadius: "8px 8px 0 0",
                }}
              />
              <div className="card-body">
                <h5 className="card-title fw-bold">{shop.name}</h5>
                <p className="text-muted mb-1">
                  <strong>Owner:</strong> {shop.owner}
                </p>
                <p className="text-muted mb-1">
                  <strong>Category:</strong> {shop.category}
                </p>
                <p className="text-muted mb-1">
                  <strong>Location:</strong> {shop.location}
                </p>
                <p
                  className="card-text mt-2"
                  style={{ fontSize: "0.95rem", color: "#555" }}
                >
                  {shop.description}
                </p>
              </div>
              <div className="card-footer bg-white border-0 text-end">
                <button
                  className="btn btn-sm"
                  style={{ backgroundColor: "#11998e", color: "#fff" }}
                >
                  View Shop
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Shop;

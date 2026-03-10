import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

const NamePrompt = ({ handleNameSubmit }) => {
  const styles = {
    overlay: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: "rgba(0, 0, 0, 0.5)",
      backdropFilter: "blur(6px)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 9999,
    },
    form: {
      background: "white",
      padding: "30px",
      borderRadius: "8px",
      boxShadow: "0 0 20px rgba(0,0,0,0.3)",
      textAlign: "center",
      minWidth: "300px",
      
    },
    input: {
      padding: "10px",
      marginTop: "10px",
      width: "100%",
      fontSize: "16px",
    },
    button: {
      marginTop: "15px",
      padding: "10px 20px",
      fontSize: "16px",
      cursor: "pointer",
    },
  };

  return (
    <>
      <div style={styles.overlay}>
        <form
          onSubmit={handleNameSubmit}
          className="bg-white p-4 rounded shadow"
          style={{
            minWidth: 320,
            maxWidth: 380,
            border: "0.5px groove brown",
            boxShadow: "2px 8px 32px rgba(69, 40, 12, 0.13)",
            zIndex: 2,
            position: "relative",
          }} 
        >
          <h5 className="mb-3 fw-bold" style={{ color: "#11998e" }}>
            What shall we call you?
          </h5>
          <div className="mb-3">
            <label className="form-label fw-semibold">
              Enter your first name:
            </label>
            <input
              type="text"
              name="firstName"
              className="form-control"
              autoFocus
              required
              maxLength={30}
              style={{ borderColor: "#43e97b" }}
            />
          </div>
          <button type="submit" className="btn btn-success w-100 fw-bold">
            Submit name
          </button>
        </form>
      </div>
    </>
  );
};

export default NamePrompt;

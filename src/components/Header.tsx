import React from "react";

const Header = () => {
  return (
    <div
      style={{
        height: 60,
        background: "white",
        display: "flex",
        alignItems: "center",
        padding: "0 20px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
      }}
    >
      <h3>SmartPOS Dashboard</h3>
    </div>
  );
};

export default Header;
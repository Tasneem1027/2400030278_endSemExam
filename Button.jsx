import React from "react";

const Button = ({ text, color = "blue", onClick }) => (
  <button
    style={{
      backgroundColor: color,
      color: "white",
      padding: "10px 20px",
      border: "none",
      borderRadius: "5px",
      margin: "5px",
      cursor: "pointer",
    }}
    onClick={onClick}
  >
    {text}
  </button>
);

export default Button;
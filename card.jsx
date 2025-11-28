import React from "react";

const Card = ({ title, content, bgColor = "#f9f9f9", children }) => (
  <div
    style={{
      backgroundColor: bgColor,
      padding: "15px",
      borderRadius: "8px",
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      margin: "10px 0",
    }}
  >
    <h3>{title}</h3>
    <p>{content}</p>
    {children}
  </div>
);

export default Card;

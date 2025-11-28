import React from "react";

const Input = ({ placeholder, borderColor = "gray", onChange }) => {
  return (
    <input
      placeholder={placeholder}
      onChange={onChange}
      style={{
        padding: "8px",
        border: `2px solid ${borderColor}`,
        borderRadius: "4px",
        margin: "5px",
      }}
    />
  );
};

export default Input;

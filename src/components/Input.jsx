import React from "react";

const Input = ({ placeholder, type = "text" }) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      style={{
        padding: "10px",
        borderRadius: "6px",
        border: "1px solid #ccc",
        width: "250px",
      }}
    />
  );
};

export default Input;
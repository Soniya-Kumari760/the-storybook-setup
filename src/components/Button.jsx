import React from "react";

const Button = ({ label, variant = "primary", disabled = false }) => {
  const styles = {
    padding: "10px 16px",
    border: "none",
    borderRadius: "6px",
    cursor: disabled ? "not-allowed" : "pointer",
    backgroundColor:
      variant === "primary"
        ? "#007bff"
        : variant === "secondary"
        ? "#6c757d"
        : "#ccc",
    color: "white",
    opacity: disabled ? 0.6 : 1,
  };

  return (
    <button style={styles} disabled={disabled}>
      {label}
    </button>
  );
};

export default Button;
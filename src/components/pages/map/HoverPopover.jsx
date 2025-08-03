import React from "react";

function StatusBox({ label, color }) {
  return (
    <div
      style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}
    >
      <div
        style={{
          width: 10,
          height: 10,
          borderRadius: 2,
          backgroundColor: color,
        }}
      />
      <span style={{ fontSize: 14 }}>{label}</span>
    </div>
  );
}

const HoverPopover = ({ open, data, x = 0, y = 0 }) => {
  const { id, isStatus, isPayment } = data || {};

  const getStatus = () => {
    if (isStatus === "busy") return { label: "Band", color: "yellow" };
    if (isStatus === "empty") return { label: "Bo‘sh", color: "#0BB2F4" };
    return { label: "Noma'lum", color: "gray" };
  };

  const getPayment = () => {
    if (isPayment === true) return { label: "Bajarilgan", color: "green" };
    if (isPayment === false) return { label: "Bajarilmagan", color: "red" };
    return { label: "Noma'lum", color: "gray" };
  };

  if (!open || !data) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: y - 500,
        left: x - 50,
        backgroundColor: "white",
        border: "1px solid #ccc",
        borderRadius: 6,
        padding: 10,
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        zIndex: 9999,
        pointerEvents: "none",
      }}
    >
      <div style={{ marginBottom: 8, fontWeight: "bold", fontSize: 14 }}>
        Do‘kon raqami: {id}
      </div>
      <StatusBox {...getStatus()} />
      <StatusBox {...getPayment()} />
    </div>
  );
};

export default HoverPopover;

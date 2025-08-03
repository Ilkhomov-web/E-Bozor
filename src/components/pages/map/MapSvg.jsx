import React from "react";
import ApovilionCard from "./ApovilionCard";
import EkShopCard from "./EkShopCard";
import ALeftShopCard from "./ALeftShopCard";
import ATopShopCard from "./ATopShopCard";

const buildings = [
  { id: "b1", isStatus: "empty", isPayment: false },
  { id: "b2", isStatus: "busy", isPayment: true },
  { id: "b3", isStatus: "empty", isPayment: false },
  { id: "b4", isStatus: "busy", isPayment: true },
  { id: "b5", isStatus: "empty", isPayment: false },
  { id: "b6", isStatus: "busy", isPayment: true },
  { id: "b7", isStatus: "empty", isPayment: true },
  { id: "b8", isStatus: "busy", isPayment: false },
  { id: "b9", isStatus: "empty", isPayment: true },
  { id: "b10", isStatus: "busy", isPayment: false },
  { id: "b11", isStatus: "empty", isPayment: false },
  { id: "b12", isStatus: "busy", isPayment: true },
  { id: "b13", isStatus: "empty", isPayment: true },
  { id: "b14", isStatus: "busy", isPayment: false },
  { id: "b15", isStatus: "empty", isPayment: false },
  { id: "b16", isStatus: "busy", isPayment: true },
  { id: "b17", isStatus: "empty", isPayment: true },
  { id: "b18", isStatus: "busy", isPayment: false },
  { id: "b19", isStatus: "empty", isPayment: true },
  { id: "b20", isStatus: "busy", isPayment: false },
  { id: "b21", isStatus: "empty", isPayment: false },
  { id: "b22", isStatus: "busy", isPayment: true },
  { id: "b23", isStatus: "empty", isPayment: true },
  { id: "b24", isStatus: "busy", isPayment: false },
];

const MapSvg = () => {
  const totalIds = 288;
  const idsPerCard = 12;
  const cardsPerRow = 12;
  const rows = 2;

  const AleftData = Array.from({ length: 22 }, (_, i) => ({
    id: `X${i + 1}`,
    isPayment: Math.random() < 0.5,
  }));

  const rectData = Array.from({ length: 30 }, (_, i) => ({
    id: `EK${i + 1}`,
    isPayment: Math.random() < 0.5,
  }));

  const ids = Array.from({ length: totalIds * rows }, (_, i) => ({
    id: `A${i + 1}`,
    isPayment: i % 2 === 0,
  }));

  const cards = [];
  for (let i = 0; i < ids.length; i += idsPerCard) {
    cards.push(ids.slice(i, i + idsPerCard));
  }

  const chunkedRows = [];
  for (let i = 0; i < cards.length; i += cardsPerRow) {
    chunkedRows.push(cards.slice(i, i + cardsPerRow));
  }

  return (
    <div className="space-y-8" style={{ display: "flex", gap: "20px" }}>
      <div>
        <div
          style={{
            width: "150px",
            height: "300px",
            border: "2px dotted black",
            position: "absolute",
            top: "-350px",
          }}
        ></div>
        <ALeftShopCard AleftData={AleftData} />
      </div>
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <div style={{ position: "absolute", top: "-350px", left: "250px" }}>
          <ATopShopCard buildings={buildings} />
        </div>
        {chunkedRows.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className="grid grid-cols-12 justify-items-center"
          >
            {row.map((cardData, cardIndex) => (
              <ApovilionCard key={cardIndex} data={cardData} />
            ))}
          </div>
        ))}
        <EkShopCard rectData={rectData} />
      </div>
    </div>
  );
};

export default MapSvg;

import React from "react";
import ApovilionCard from "./ApovilionCard";
import EkShopCard from "./EkShopCard";

const MapSvg = () => {
  const totalIds = 288; // 2 row × 144 id
  const idsPerCard = 12;
  const cardsPerRow = 12;
  const rows = 2;

  const rectData = Array.from({ length: 30 }, (_, i) => ({
    id: `a${i + 1}`,
    isPayment: Math.random() < 0.5,
  }));

  // id array yaratamiz
  const ids = Array.from({ length: totalIds * rows }, (_, i) => ({
    id: `a${i + 1}`,
    isPayment: i % 2 === 0,
  }));

  // ApovilionCard uchun 12 tadan id ajratamiz
  const cards = [];
  for (let i = 0; i < ids.length; i += idsPerCard) {
    cards.push(ids.slice(i, i + idsPerCard));
  }

  // Endi har bir rowda 12 ta card bo'lishi uchun 12 tadan bo‘lamiz
  const chunkedRows = [];
  for (let i = 0; i < cards.length; i += cardsPerRow) {
    chunkedRows.push(cards.slice(i, i + cardsPerRow));
  }

  return (
    <div className="space-y-8">
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        {chunkedRows.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className="grid grid-cols-12 gap-4 justify-items-center"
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

import React from "react";

const EkShopCard = ({ rectData }) => {
  return (
    <div style={{ marginTop: "20px" }}>
      <div
        style={{
          display: "flex",
          flexWrap: "nowrap",
          width: "fit-content",
        }}
      >
        {rectData.map((item, index) => {
          const isGapAfter = item.id === "EK14";

          return (
            <React.Fragment key={item.id}>
              <svg
                width="54"
                height="64"
                viewBox="0 0 54 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{
                  margin: 0,
                  padding: 0,
                }}
              >
                <rect
                  x="0.5"
                  y="0.5"
                  width="53"
                  height="63"
                  fill="#0BB2F4"
                  fillOpacity="0.33"
                  stroke="black"
                  onClick={() => console.log(`Clicked on ${item.id}`)}
                />
                <ellipse
                  cx="27.1307"
                  cy="31.6595"
                  rx="7.97252"
                  ry="5.65952"
                  fill="white"
                />
                <text
                  x="27"
                  y="32"
                  textAnchor="middle"
                  alignmentBaseline="middle"
                  fontSize="4"
                  fill="black"
                >
                  {item.id}
                </text>
              </svg>

              {isGapAfter && (
                <div
                  style={{
                    width: "54px",
                    height: "64px",
                    border: "1px dashed transparent",
                  }}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default EkShopCard;

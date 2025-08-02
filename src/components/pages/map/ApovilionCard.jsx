import React from "react";

const ApovilionCard = ({ data = [] }) => {
  const getFill = (index) => (data[index]?.isPayment ? "#4CAF50" : "#FF0000");
  const getText = (index) => data[index]?.id || "";

  return (
    <svg
      width="82"
      height="159"
      viewBox="0 0 82 159"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* LEFT SIDE RECTANGLES */}
      <rect
        x="0.5"
        y="0.5"
        width="34.0754"
        height="24"
        fill={getFill(0)}
        stroke="black"
      />
      <rect
        x="0.5"
        y="134.5"
        width="34.0754"
        height="24"
        fill={getFill(5)}
        stroke="black"
      />
      <rect
        x="0.5"
        y="52.5"
        width="28"
        height="15.646"
        transform="rotate(-90 0.5 52.5)"
        fill={getFill(1)}
        stroke="black"
      />
      <rect
        x="0.5"
        y="79.5"
        width="28"
        height="15.646"
        transform="rotate(-90 0.5 79.5)"
        fill={getFill(2)}
        stroke="black"
      />
      <rect
        x="0.5"
        y="107.5"
        width="28"
        height="15.646"
        transform="rotate(-90 0.5 107.5)"
        fill={getFill(3)}
        stroke="black"
      />
      <rect
        x="0.5"
        y="134.5"
        width="28"
        height="15.646"
        transform="rotate(-90 0.5 134.5)"
        fill={getFill(4)}
        stroke="black"
      />

      {/* LEFT SIDE LABELS */}
      <ellipse
        cx="16.9"
        cy="13"
        rx="5.5"
        ry="6.5"
        fill="white"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      />
      <text x="13" y="15.5" fontSize="4" fill="black">
        {getText(0)}
      </text>

      <ellipse
        cx="8.6"
        cy="37"
        rx="5.5"
        ry="6.5"
        fill="white"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      />
      <text x="5" y="39.5" fontSize="4" fill="black">
        {getText(1)}
      </text>

      <ellipse
        cx="8.6"
        cy="64"
        rx="5.5"
        ry="6.5"
        fill="white"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      />
      <text x="5" y="66.5" fontSize="4" fill="black">
        {getText(2)}
      </text>

      <ellipse
        cx="8.6"
        cy="94"
        rx="5.5"
        ry="6.5"
        fill="white"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      />
      <text x="5" y="96.5" fontSize="4" fill="black">
        {getText(3)}
      </text>

      <ellipse
        cx="8.6"
        cy="121"
        rx="5.5"
        ry="6.5"
        fill="white"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      />
      <text x="5" y="123.5" fontSize="4" fill="black">
        {getText(4)}
      </text>

      <ellipse
        cx="16.9"
        cy="146"
        rx="5.5"
        ry="6.5"
        fill="white"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      />
      <text x="13" y="148.5" fontSize="4" fill="black">
        {getText(5)}
      </text>

      {/* RIGHT SIDE RECTANGLES */}
      <rect
        x="46.8708"
        y="0.5"
        width="34.0754"
        height="24"
        fill={getFill(6)}
        stroke="black"
      />
      <rect
        x="46.8708"
        y="134.5"
        width="34.0754"
        height="24"
        fill={getFill(11)}
        stroke="black"
      />
      <rect
        x="65.3003"
        y="52.5"
        width="28"
        height="15.646"
        transform="rotate(-90 65.3003 52.5)"
        fill={getFill(7)}
        stroke="black"
      />
      <rect
        x="65.3003"
        y="79.5"
        width="28"
        height="15.646"
        transform="rotate(-90 65.3003 79.5)"
        fill={getFill(8)}
        stroke="black"
      />
      <rect
        x="65.3003"
        y="107.5"
        width="28"
        height="15.646"
        transform="rotate(-90 65.3003 107.5)"
        fill={getFill(9)}
        stroke="black"
      />
      <rect
        x="65.3003"
        y="134.5"
        width="28"
        height="15.646"
        transform="rotate(-90 65.3003 134.5)"
        fill={getFill(10)}
        stroke="black"
      />

      {/* RIGHT SIDE LABELS */}
      <ellipse
        cx="63.9"
        cy="12"
        rx="5.5"
        ry="6.5"
        fill="white"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      />
      <text x="60" y="14.5" fontSize="4" fill="black">
        {getText(6)}
      </text>

      <ellipse
        cx="73.4"
        cy="36"
        rx="5.5"
        ry="6.5"
        fill="white"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      />
      <text x="70" y="38.5" fontSize="4" fill="black">
        {getText(7)}
      </text>

      <ellipse
        cx="73.4"
        cy="63"
        rx="5.5"
        ry="6.5"
        fill="white"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      />
      <text x="70" y="65.5" fontSize="4" fill="black">
        {getText(8)}
      </text>

      <ellipse
        cx="73.4"
        cy="93"
        rx="5.5"
        ry="6.5"
        fill="white"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      />
      <text x="70" y="95.5" fontSize="4" fill="black">
        {getText(9)}
      </text>

      <ellipse
        cx="73.4"
        cy="120"
        rx="5.5"
        ry="6.5"
        fill="white"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      />
      <text x="70" y="122.5" fontSize="4" fill="black">
        {getText(10)}
      </text>

      <ellipse
        cx="63.9"
        cy="145"
        rx="5.5"
        ry="6.5"
        fill="white"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      />
      <text x="60" y="147.5" fontSize="4" fill="black">
        {getText(11)}
      </text>
    </svg>
  );
};

export default ApovilionCard;

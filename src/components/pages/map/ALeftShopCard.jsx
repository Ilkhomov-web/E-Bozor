import React from "react";

const ALeftShopCard = () => {
  const AleftData = Array.from({ length: 22 }, (_, i) => ({
    id: `${i + 1}`,
    isPayment: false,
  }));

  const order = [
    [22, 1],
    [21, 2],
    [20, 3],
    [19, 4],
    [18, 5],
    [17, 6],
    [16, 7],
    [15, 8],
    [9, null, "wide"],
    [14, 10],
    [13, 11],
    [12, null, "wide"],
  ];

  const getBox = (id) => {
    const item = AleftData.find((el) => el.id === `${id}`);
    if (!item) return null;

    const isWide = id === 9 || id === 12;
    const width = isWide ? 130 : 60;

    return (
      <div key={id} style={{ width, height: 60 }}>
        <svg
          width={width}
          height={60}
          viewBox={`0 0 ${width} 60`}
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="0.5"
            y="0.5"
            width={width - 1}
            height="59"
            fill="#0BB2F4"
            fillOpacity="0.33"
            stroke="black"
          />
          <ellipse cx="15" cy="14" rx="7.5" ry="5.65952" fill="white" />
          <text x="13" y="15.5" fontSize="4" fill="black">
            {item?.id}
          </text>
        </svg>
      </div>
    );
  };

  // Statik box (pastdan 1 dona, border bilan)
  const renderStaticBox = () => {
    const width = 10;
    return (
      <div style={{ width, height: 60 }}>
        <svg
          width="130"
          height="81"
          viewBox="0 0 130 81"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M64.751 40.686V80.4995H5C2.51472 80.4995 0.5 78.4848 0.5 75.9995V40.686H64.751Z"
            fill="#0BB2F4"
            fillOpacity="0.33"
            stroke="black"
          />
          <rect
            x="0.5"
            y="18.0814"
            width="64.251"
            height="22.2326"
            fill="#D5FF00"
            stroke="black"
          />
          <rect
            x="65.249"
            y="40.686"
            width="20.583"
            height="39.814"
            fill="#0BB2F4"
            fillOpacity="0.33"
            stroke="black"
          />
          <rect
            x="86.3301"
            y="40.686"
            width="22.0888"
            height="39.814"
            fill="#0BB2F4"
            fillOpacity="0.33"
            stroke="black"
          />
          <path
            d="M129.5 40.686V75.9995C129.5 78.4848 127.485 80.4995 125 80.4995H108.917V40.686H129.5Z"
            fill="#0BB2F4"
            fillOpacity="0.33"
            stroke="black"
          />
          <path
            d="M129.5 0.5V40.3135H65.249V17.709H0.5V0.5H129.5Z"
            fill="#0BB2F4"
            fillOpacity="0.33"
            stroke="black"
          />
        </svg>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-0">
      {order.map(([left, right, wide], idx) => {
        if (wide) {
          return (
            <div key={idx} className="flex">
              {getBox(left)}
            </div>
          );
        }
        return (
          <div key={idx} className="flex">
            {getBox(left)}
            {getBox(right)}
          </div>
        );
      })}

      {/* Statik quti (12dan pastda) */}
      <div>{renderStaticBox()}</div>
    </div>
  );
};

export default ALeftShopCard;

// import React from "react";

// const EkShopCard = (prop) => {
//   const { rectData } = prop;
//   //   console.log("rectData", rectData);

//   return (
//     <div>
//       <div
//         style={{
//           display: "flex",
//           background: "red",
//           //   padding: "10px",
//           justifyContent: "left",
//         }}
//       >
//         {rectData.map((item) => {
//           return (
//             <svg
//               width="54"
//               height="64"
//               viewBox="0 0 54 64"
//               fill="none"
//               xmlns="http://www.w3.org/2000/svg"
//               key={item.id}
//             >
//               <rect
//                 x="0.5"
//                 y="0.5"
//                 width="53"
//                 height="63"
//                 fill="#0BB2F4"
//                 fillOpacity="0.33"
//                 stroke="black"
//                 onClick={() => console.log(`Clicked on ${item.id}`)}
//               />
//               <ellipse
//                 cx="27.1307"
//                 cy="31.6595"
//                 rx="7.97252"
//                 ry="5.65952"
//                 fill="white"
//               />
//               <text
//                 x="27"
//                 y="32"
//                 textAnchor="middle"
//                 alignmentBaseline="middle"
//                 fontSize="4"
//                 fill="black"
//               >
//                 {item.id.slice(1)}-EK
//               </text>
//             </svg>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default EkShopCard;

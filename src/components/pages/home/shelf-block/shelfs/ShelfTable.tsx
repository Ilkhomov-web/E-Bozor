import { stallData } from "@/components/pages/constants";
import { useRouter, useSearchParams } from "next/navigation";
import React from "react";

const ShelfTable = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const handleHistory = (item: any) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("history", item["тадбиркорлик субъекти"]);
    router.push(`?${params.toString()}`);
  };

//   const totalRow = {
//       ҳисобланди: stallData.reduce((a, b) => a + b.ҳисобланди, 0),
//       ҳисобланди: stallData.reduce((a, b) => a + b.ҳисобланди, 0),
//       ҳисобланди: stallData.reduce((a, b) => a + b.ҳисобланди, 0),
//       ҳисобланди: stallData.reduce((a, b) => a + b.ҳисобланди, 0),
//       ҳисобланди: stallData.reduce((a, b) => a + b.ҳисобланди, 0),
//       ҳисобланди: stallData.reduce((a, b) => a + b.ҳисобланди, 0),
//       ҳисобланди: stallData.reduce((a, b) => a + b.ҳисобланди, 0),
//       ҳисобланди: stallData.reduce((a, b) => a + b.ҳисобланди, 0),
//       ҳисобланди: stallData.reduce((a, b) => a + b.ҳисобланди, 0),
//   }
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse border border-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="border border-gray-200 px-3 py-2 text-center font-semibold min-w-[60px]">
              №
            </th>
            <th className="border border-gray-200 px-3 py-2 text-center font-semibold min-w-[134px]">
              раста рақами
            </th>
            <th className="border border-gray-200 px-3 py-2 text-center font-semibold min-w-[56px]">
              ID
            </th>
            <th className="border border-gray-200 px-3 py-2 text-center font-semibold min-w-[115px]">
              ҳисобланди
            </th>
            <th className="border border-gray-200 px-3 py-2 text-center font-semibold min-w-[133px]">
              тўланган (сўм){" "}
            </th>
            <th className="border border-gray-200 px-3 py-2 text-center font-semibold min-w-[300px]">
              тадбиркорлик субъекти{" "}
            </th>
            <th className="border border-gray-200 px-3 py-2 text-center font-semibold min-w-[134px]">
              ПИНФЛ
            </th>
            <th className="border border-gray-200 px-3 py-2 text-center font-semibold min-w-[400px]">
              маҳсулот номи{" "}
            </th>
            <th className="border border-gray-200 px-3 py-2 text-center font-semibold min-w-[77px]">
              ҳолати
            </th>
          </tr>
        </thead>
        <tbody>
          {stallData?.map((item) => (
            <tr key={item.ID}>
              <td className="border border-gray-200 px-3 py-2 text-center font-medium">
                {item["№"]}
              </td>
              <td className="border border-gray-200 px-2 py-2 text-center">
                {item["раста рақами"]}
              </td>
              <td className="border border-gray-200 px-2 py-2 text-center">
                {item.ID}
              </td>
              <td className="border border-gray-200 px-2 py-2 text-center">
                {item.ҳисобланди}
              </td>
              <td className="border border-gray-200 px-2 py-2 text-center">
                <p className="underline cursor-pointer" onClick={() => handleHistory(item)}>
                  {item["тўланган (сўм)"]}
                </p>
              </td>
              <td className="border border-gray-200 px-2 py-2 text-center">
                {item["тадбиркорлик субъекти"]}{" "}
              </td>
              <td className="border border-gray-200 px-2 py-2 text-center">
                {item.ПИНФЛ}
              </td>
              <td className="border border-gray-200 px-2 py-2 text-center">
                {item["маҳсулот номи"]}
              </td>
              <td className="border border-gray-200 px-2 py-2 text-center">
                <span className="bg-red-500 text-white rounded-[8px] pb-[1px] px-2">
                  банд
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ShelfTable;

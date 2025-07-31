"use client";
import { Container } from "@/components/Container";
import { useParams, usePathname, useSearchParams } from "next/navigation";
import React from "react";

const PaymentHistory = () => {
  const params = useParams();
  const name = decodeURIComponent(params.subslug as string)
  const data = [1, 2, 3, 4, 4, 4, 3, 3, 5, 3];
  return (
    <Container className="mt-6 mb-5">
      <h3 className="text-[22px] text-black font-semibold mb-5">Тўловлар тарихи</h3>
      <div className="border border-gray-200 overflow-hidden rounded-[12px]">
          <table className="w-full border-collapse border border-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="border border-gray-200 px-3 py-2 text-center font-semibold min-w-[60px]">
                  №
                </th>
                <th className="border border-gray-200 px-3 py-2 text-center font-semibold min-w-[354px]">
                  тадбиркорлик субъекти
                </th>
                <th className="border border-gray-200 px-3 py-2 text-center font-semibold min-w-[186px]">
                  ПИНФЛ
                </th>
                <th className="border border-gray-200 px-3 py-2 text-center font-semibold min-w-[148px]">
                  тўлов тури
                </th>
                <th className="border border-gray-200 px-3 py-2 text-center font-semibold min-w-[158px]">
                  сумма (сўм)
                </th>
                <th className="border border-gray-200 px-3 py-2 text-center font-semibold min-w-[213px]">
                  тўланган вақти
                </th>
              </tr>
            </thead>
            <tbody>
              {data?.map((item, i) => (
                <tr key={i}>
                  <td className="border border-gray-200 px-3 py-2 text-center font-medium">
                    {i + 1}
                  </td>
                  <td className="border border-gray-200 px-2 py-2 text-center">
                    {name}
                  </td>
                  <td className="border border-gray-200 px-2 py-2 text-center">
                    33012743950056
                  </td>
                  <td className="border border-gray-200 px-2 py-2 text-center">
                    MANUAL
                  </td>
                  <td className="border border-gray-200 px-2 py-2 text-center">
                    14 000
                  </td>
                  <td className="border border-gray-200 px-2 py-2 text-center">
                    02.05.2025 12:58:34
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
    </Container>
  );
};

export default PaymentHistory;

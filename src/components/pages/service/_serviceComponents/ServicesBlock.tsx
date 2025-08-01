"use client"

import { Container } from "@/components/Container";
import FilterServices from "./FilterServices";
import { serviceData } from "../../constants";
import { useRouter } from "next/navigation";


const ServicesBlock = () => {
  // 🧮 Umumiy qiymatlarni hisoblaymiz
  const totalNumber = serviceData.reduce((acc, item) => acc + item.number, 0);
  const totalPaid = serviceData.reduce((acc, item) => acc + item.paid, 0);

  const router = useRouter();

  const handleSlugNavigation = (slug: string) => {
    const params = new URLSearchParams(window.location.search);
    router.push(`/service/${slug}?${params.toString()}`);
  };

  return (
    <Container className="py-6 space-y-6">
      <div className="flex flex-col bg-white rounded-lg border border-border">
        <FilterServices />

        <div className="p-6 overflow-x-auto">
          <table className="w-full border-collapse border border-gray-200 rounded-lg">
            <thead className="bg-gray-50">
              <tr>
                <th className="border border-gray-200 px-3 py-2 text-center font-bold text-gray-800 text-sm">
                  №
                </th>
                <th className="border border-gray-200 px-40 py-2 text-center font-bold text-gray-800 text-sm">
                  Xizmat turlari
                </th>
                <th className="border border-gray-200 px-3 py-2 text-center font-bold text-gray-800 text-sm">
                  soni
                </th>
                <th className="border border-gray-200 px-3 py-2 text-center font-bold text-gray-800 text-sm">
                  {`to'langan`}
                </th>
              </tr>
            </thead>

            <tbody>
              {serviceData.map((item) => (
                <tr
                  key={item.no}
                  className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
                >
                  <td className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm">
                    {item.no}
                  </td>

                  <td
                    onClick={() => handleSlugNavigation('item')}
                    className="border border-gray-200 px-3 py-2 text-left font-semibold text-sm text-gray-700 underline cursor-pointer"
                  >
                    {item.type}
                  </td>

                  <td className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm">
                    {item.number}
                  </td>
                  <td className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm">
                    {item.paid.toLocaleString("ru-RU")}
                  </td>
                </tr>
              ))}
            </tbody>

            <tfoot>
              <tr>
                <td className="border border-gray-200 px-3 py-2"></td>
                <td className="border border-gray-200 px-3 py-2 text-center text-gray-800 font-bold text-sm">
                  {serviceData.length}
                </td>
                <td className="border border-gray-200 px-3 py-2 text-center text-gray-800 font-bold text-sm">
                  {totalNumber}
                </td>
                <td className="border border-gray-200 px-3 py-2 text-center text-gray-800 font-bold text-sm">
                  {totalPaid.toLocaleString("ru-RU")}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </Container>
  );
};

export default ServicesBlock;

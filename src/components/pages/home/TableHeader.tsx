import React from "react";

const TableHeader = () => {
	return (
		<thead>
			<tr className="bg-gray-50">
				<th
					className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
					rowSpan={2}
				>
					№
				</th>
				<th
					className="border border-gray-200 px-3 py-2 min-w-[120px] font-semibold text-sm"
					rowSpan={2}
				>
					Номи
				</th>
				<th
					className="border border-gray-200 px-3 py-2 min-w-[120px] font-semibold text-sm"
					rowSpan={2}
				>
					Бозор ҳудудидаги жами турғун савдошахобчалар сони
				</th>
				<th
					className="border border-gray-200 px-3 py-2 min-w-[120px] font-semibold text-sm"
					rowSpan={2}
				>
					Бозор маъмуряти билан шартнома тузган шахобчалар сони
				</th>
				<th
					className="border border-gray-200 px-3 py-2 min-w-[120px] font-semibold text-sm"
					rowSpan={2}
				>
					Савдо шахобчаси ер майдони (м²)
				</th>
				<th
					className="border border-gray-200 px-3 py-2 min-w-[120px] font-semibold text-sm"
					rowSpan={2}
				>
					Хизматлар учун ҳисобланган тўлов суммаси
				</th>
				<th
					className="border border-gray-200 px-3 py-2 min-w-[120px] font-semibold text-sm"
					rowSpan={2}
				>
					Шартнома асосида жами сумма
				</th>
				<th
					className="border border-gray-200 px-3 py-2 min-w-[150px] font-semibold text-sm bg-green-50"
					colSpan={3}
				>
					Тўланди
				</th>
				<th
					className="border border-gray-200 px-3 py-2 min-w-[150px] font-semibold text-sm bg-red-50"
					colSpan={3}
				>
					Тўланмаган (қисман тўланмаган)
				</th>
				<th
					className="border border-gray-200 px-3 py-2 w-24 text-center font-semibold text-sm"
					rowSpan={2}
				>
					Амаллар
				</th>
			</tr>
			<tr className="bg-gray-50">
				<th className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm bg-green-50">
					Сони
				</th>
				<th className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm bg-green-50">
					Суммаси
				</th>
				<th className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm bg-green-50">
					Фоиз
				</th>
				<th className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm bg-red-50">
					Сони
				</th>
				<th className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm bg-red-50">
					Суммаси
				</th>
				<th className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm bg-red-50">
					Фоиз
				</th>
			</tr>
		</thead>
	);
};

export default TableHeader;

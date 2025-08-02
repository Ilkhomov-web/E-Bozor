import React from "react";

const TableHeader = () => {
	return (
		<thead className="bg-gray-50">
			<tr>
				<th
					className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
					rowSpan={3}
				>
					№
				</th>
				<th
					className="border border-gray-200 px-3 py-2 min-w-[48px] font-semibold text-sm"
					rowSpan={3}
				>
					ID
				</th>
				<th
					rowSpan={3}
					className="border border-gray-200 px-3 py-2 min-w-[79px] text-center font-semibold text-sm"
				>
					дўкон рақами
				</th>
				<th
					rowSpan={3}
					className="border border-gray-200 px-3 py-2 min-w-[154px] text-center font-semibold text-sm"
				>
					кадастр рақами
				</th>
				<th
					colSpan={2}
					className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
				>
					тадбиркорлик субъекти
				</th>
				<th
					colSpan={2}
					className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
				>
					ижарачи
				</th>
				<th
					rowSpan={3}
					className="border border-gray-200 px-3 py-2 min-w-[200px] text-center font-semibold text-sm"
				>
					бозор маъмуряти билан шартнома тузган мулкдорларнинг савдо шахобчаси
					ер майдони (м/кв)
				</th>
				<th
					rowSpan={3}
					className="border border-gray-200 px-3 py-2 min-w-[200px] text-center font-semibold text-sm"
				>
					бозор маъмуряти томонидан кўрсатилган хизматлар учун ҳисобланган тўлов
					суммаси (савдо майдони хисобидан)
				</th>
				<th
					rowSpan={3}
					className="border border-gray-200 px-3 py-2  min-w-[200px] text-center font-semibold text-sm"
				>
					реклама хизматига ажратилган майдон учун ҳисобланган тўлов суммаси
				</th>
				<th
					rowSpan={3}
					className="border border-gray-200 px-3 py-2 min-w-[172px] text-center font-semibold text-sm"
				>
					раста хизмати учун ҳисобланган тўлов суммаси
				</th>
				<th
					rowSpan={3}
					className="border border-gray-200 px-3 py-2 min-w-[150px] text-center font-semibold text-sm"
				>
					шартнома асосида жами ҳисобланган сумма
				</th>
				<th
					colSpan={4}
					className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
				>
					ижара шартнома
				</th>
				<th
					rowSpan={3}
					className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
				>
					йил бошидан хисобланган ижара суммаси
				</th>
				<th
					rowSpan={3}
					className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
				>
					йил бошидан тўланган ижара суммаси
				</th>
				<th
					rowSpan={3}
					className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
				>
					қарздорлик
				</th>
				<th
					rowSpan={3}
					className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
				>
					ортиқча тўлов
				</th>
			</tr>

			<tr>
				<th rowSpan={2} className="border border-gray-200 px-3 py-2 min-w-[323px] text-center font-semibold text-sm ">
					номи
				</th>
				<th rowSpan={2} className="border border-gray-200 px-3 py-2 min-w-[134px] text-center font-semibold text-sm ">
					СТИР / ПИНФЛ
				</th>
				<th rowSpan={2} className="border border-gray-200 px-3 py-2 min-w-[304px] text-center font-semibold text-sm ">
					тадбиркор
				</th>
				<th rowSpan={2} className="border border-gray-200 px-3 py-2 min-w-[125px] text-center font-semibold text-sm ">
					СТИР/ПИНФЛ
				</th>
				<th rowSpan={2} className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm ">
					рақами
				</th>
				<th rowSpan={2} className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm ">
					санаси
				</th>
				<th colSpan={2} className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm ">
					имзолаган сана
				</th>
			</tr>
			<tr>
				<th className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm ">
					раҳбар
				</th>
				<th className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm ">
					ижарачи
				</th>
			</tr>
		</thead>
	);
};

export default TableHeader;

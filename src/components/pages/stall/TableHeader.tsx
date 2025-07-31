import React from "react";

const TableHeader = () => {
	return (
		<thead className="bg-gray-50">
			<tr>
				<th
					className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
					rowSpan={4}
				>
					№
				</th>
				<th
					className="border border-gray-200 px-3 py-2 min-w-[200px] font-semibold text-sm"
					rowSpan={4}
				>
					Номи
				</th>
				<th
					colSpan={9}
					className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
				>
					10.07.2025 даги кунлик маълумот
				</th>
				<th
					colSpan={4}
					className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
				>
					09.07.2025 га нисбатан фарқи
				</th>
			</tr>

			<tr>
				<th
					colSpan={5}
					className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm "
				>
					Сони
				</th>
				<th
					colSpan={4}
					className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
				>
					Суммаси
				</th>
				<th
					rowSpan={3}
					className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
				>
					сони
				</th>
				<th
					rowSpan={3}
					className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
				>
					%
				</th>
				<th
					rowSpan={3}
					className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
				>
					сўм, минг сўм
				</th>
				<th
					rowSpan={3}
					className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
				>
					%
				</th>
			</tr>

			<tr className="">
				<th
					rowSpan={2}
					className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
				>
					мавжуд ўринлар сони
				</th>
				<th
					rowSpan={2}
					className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
				>
					банд ўринлар сони
				</th>
				<th
					rowSpan={2}
					className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
				>
					%
				</th>
				<th
					rowSpan={2}
					className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
				>
					бўш ўринлар сони
				</th>
				<th
					rowSpan={2}
					className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
				>
					%
				</th>
				<th
					rowSpan={2}
					className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
				>
					амалга оширилиши керак бўлган патта тўлови суммаси, минг сўм
				</th>
				<th
					rowSpan={2}
					className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
				>
					амалга оширилган тўлов суммаси, минг сўм
				</th>
				<th
					rowSpan={1}
					colSpan={2}
					className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
				>
					фарқи
				</th>
			</tr>
			<tr>
				<th className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm">
					фарқи
				</th>
				<th className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm">
					сўмда, минг сўм
				</th>
			</tr>
		</thead>
	);
};

export default TableHeader;

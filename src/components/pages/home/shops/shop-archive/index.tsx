import { Container } from "@/components/Container";
import React from "react";

const ShopArchive = () => {
	return (
		<div>
			<Container>
				<p className="text-[22px] text-black font-semibold mb-5 mt-7">
					"PASTDARG`OM MEVA-SABZAVOT DEHQON BOZORI" MCHJдаги ижарачи AMANOV AZIZ
					SHAVKATOVICHнинг № Пав 6 рақамли савдо дўкони бўйича 01.03.2025 йилда
					ҳисобланган ва тўланган тўловлар бўйича шахсий ҳисоб варақаси
				</p>
				<div className="border border-gray-200 overflow-hidden rounded-[12px] mb-9">
					<div className="overflow-x-auto md:p-6">
						<table className="w-full border-collapse border border-gray-200">
							<thead className="bg-gray-50">
								<tr>
									<th
										rowSpan={2}
										className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
									>
										№
									</th>
									<th
										rowSpan={2}
										className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
									>
										ID
									</th>
									<th
										rowSpan={2}
										className="border min-w-[110px] border-gray-200 px-3 py-2 text-center font-semibold text-sm"
									>
										сана
									</th>
									<th
										rowSpan={2}
										className="min-w-[70px] border border-gray-200 px-2 py-2 text-center font-semibold text-sm"
									>
										ҳисобланган сумма
									</th>
									<th
										rowSpan={2}
										className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
									>
										тўланган
									</th>
									<th
										rowSpan={2}
										className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
									>
										қарз
									</th>
									<th
										rowSpan={2}
										className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
									>
										ортиқча тўлов
									</th>
									<th
										rowSpan={2}
										className="border min-w-[160px] border-gray-200 px-3 py-2 text-center font-semibold text-sm"
									>
										номи
									</th>
									<th
										colSpan={2}
										className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
									>
										ижарачи тафсилотлари
									</th>
									<th
										colSpan={2}
										className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
									>
										янгиланган
									</th>
								</tr>
								<tr>
									<th className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm">
										ИНН
									</th>
									<th className="border min-w-[220px] border-gray-200 px-3 py-2 text-center font-semibold text-sm">
										номи
									</th>
									<th className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm">
										томонидан
									</th>
									<th className="border min-w-[170px] border-gray-200 px-3 py-2 text-center font-semibold text-sm">
										санаси
									</th>
								</tr>
							</thead>
							<tbody>
							{Array.from({ length: 7 }).map((item, i) => (
								<tr key={i}>
									<td className="border font-medium border-gray-200 px-3 py-2 text-center">
										{i+1}
									</td>
									<td className="border border-gray-200 px-3 py-2 text-center">
										1
									</td>
									<td className="border border-gray-200 px-3 py-2 text-center">
										2023-04-01
									</td>
									<td className="border border-gray-200 px-3 py-2 text-center">
										1000000
									</td>
									<td className="border border-gray-200 px-3 py-2 text-center">
										1000000
									</td>
									<td className="border border-gray-200 px-3 py-2 text-center">
										0
									</td>
									<td className="border border-gray-200 px-3 py-2 text-center">
										0
									</td>
									<td className="border border-gray-200 px-3 py-2 text-center">
										Global Traders Co.
									</td>
									<td className="border border-gray-200 px-3 py-2 text-center">
										1234567890
									</td>
									<td className="border border-gray-200 px-3 py-2 text-center">
										Central Bazaar LLC
									</td>
									<td className="border border-gray-200 px-3 py-2 text-center">
										admin
									</td>
									<td className="border border-gray-200 px-3 py-2 text-center">
										2023-04-01 10:00:00
									</td>
								</tr>
							))}
							</tbody>
						</table>
					</div>
				</div>
			</Container>
		</div>
	);
};

export default ShopArchive;

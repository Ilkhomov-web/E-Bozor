'use client'
import React from "react";
import { marketBlockData } from "../constants";
import { Edit, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";

const TableBody = () => {
	const router = useRouter()

	const total = {
		jami_savdo_shahobchalari_soni: marketBlockData.reduce((a,b) => a+ b.jami_savdo_shahobchalari_soni, 0),
		shartnoma_tuzgan_soni: marketBlockData.reduce((a,b) => a+ b.shartnoma_tuzgan_soni, 0),
		yer_maydoni_m2: marketBlockData.reduce((a,b) => a+ b.yer_maydoni_m2, 0),
		xizmat_tolovi: marketBlockData.reduce((a,b) => a+ b.xizmat_tolovi, 0),
		shartnoma_jami_summasi: marketBlockData.reduce((a,b) => a+ b.shartnoma_jami_summasi, 0),
		tolangan_soni: marketBlockData.reduce((a,b) => a+ b.tolandi.soni, 0),
		tolangan_summa: marketBlockData.reduce((a,b) => a+ b.tolandi.summasi, 0),
		tolangan_foizi: marketBlockData.reduce((a,b) => a+ b.tolandi.foiz, 0),
		tolanmagan_soni: marketBlockData.reduce((a,b) => a+ b.tolanmagan.soni, 0),
		tolanmagan_summasi: marketBlockData.reduce((a,b) => a+ b.tolanmagan.summasi, 0),
		tolanmagan_foizi: marketBlockData.reduce((a,b) => a+ b.tolanmagan.foiz, 0),
	}

	const handleSelectStall = (value: string) => {
		if(value === "Do'konlar") {
			router.push(`/market/shops`)
		} else {
			router.push(`/market/another-shops`)
		}
	}

	return (
		<tbody>
			{marketBlockData.map((row, i) => (
				<tr key={i} className="hover:bg-gray-50">
					<td className="border border-gray-200 px-3 py-2 text-center font-medium">
						{i}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-left">
						<span
							onClick={() => handleSelectStall(row.nomi)}
							className="underline cursor-pointer decoration-1"
						>
							{row.nomi}
						</span>
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center">
						{row.jami_savdo_shahobchalari_soni}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center">
						{row.shartnoma_tuzgan_soni}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center">
						{row.yer_maydoni_m2}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-right">
						{row.xizmat_tolovi}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-right font-semibold">
						{row.shartnoma_jami_summasi}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center bg-green-50">
						{row.tolandi.soni}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-right bg-green-50">
						{row.tolandi.summasi}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center bg-green-50">
						<span>{row.tolandi.foiz}%</span>
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center bg-red-50">
						{row.tolanmagan.soni}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-right bg-red-50">
						{row.tolanmagan.summasi}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center bg-red-50">
						<span>{row.tolanmagan.foiz}%</span>
					</td>
					<td className="border border-gray-200 px-3 py-2">
						<div className="flex gap-1">
							<button className="p-2 text-blue-600 hover:bg-blue-50 rounded border border-gray-200">
								<Edit size={14} />
							</button>
							<button className="p-2 text-red-600 hover:bg-red-50 rounded border border-gray-200">
								<Trash2 size={14} />
							</button>
						</div>
					</td>
				</tr>
			))}

			{/* Total Row */}
			<tr className="font-semibold border-t border-border">
				<td
					className="border border-gray-200 px-3 py-2 text-center text-gray-800"
					colSpan={2}
				>
					Жами
				</td>
				<td className="border border-gray-200 px-3 py-2 text-center text-gray-800">
					{total.jami_savdo_shahobchalari_soni}
				</td>
				<td className="border border-gray-200 px-3 py-2 text-center text-gray-800">
					{total.shartnoma_tuzgan_soni}
				</td>
				<td className="border border-gray-200 px-3 py-2 text-center text-gray-800">
					{total.yer_maydoni_m2}
				</td>
				<td className="border border-gray-200 px-3 py-2 text-right text-gray-800">
					{total.xizmat_tolovi}
				</td>
				<td className="border border-gray-200 px-3 py-2 text-right text-gray-800">
					{total.shartnoma_jami_summasi}
				</td>
				<td className="border border-gray-200 px-3 py-2 text-center text-gray-800 bg-green-50">
					{total.tolangan_soni}
				</td>
				<td className="border border-gray-200 px-3 py-2 text-right text-gray-800 bg-green-50">
					{total.tolangan_summa}
				</td>
				<td className="border border-gray-200 px-3 py-2 text-center text-gray-800 bg-green-50">
					{total.tolangan_foizi / marketBlockData.length}%
				</td>
				<td className="border border-gray-200 px-3 py-2 text-center text-gray-800 bg-red-50">
					{total.tolanmagan_soni}
				</td>
				<td className="border border-gray-200 px-3 py-2 text-right text-gray-800 bg-red-50">
					{total.tolangan_summa}
				</td>
				<td className="border border-gray-200 px-3 py-2 text-center text-gray-800 bg-red-50">
					{total.tolanmagan_foizi / marketBlockData.length}%
				</td>
				<td className="border border-gray-200 px-3 py-2"></td>
			</tr>
		</tbody>
	);
};

export default TableBody;

import React from "react";
import { shelfBlockData } from "../../constants";
import { useRouter, useSearchParams } from "next/navigation";

const TableBody = () => {
	const router = useRouter();
	const searchParams = useSearchParams();

	const totalRow = {
		available: shelfBlockData.reduce((a, b) => a + b.available, 0),
		busy: shelfBlockData.reduce((a, b) => a + b.busy, 0),
		busy_percentage: shelfBlockData.reduce(
			(a, b) => a + (b.busy / b.available) * 100,
			0
		),
		free: shelfBlockData.reduce((a, b) => a + b.free, 0),
		free_percentage: shelfBlockData.reduce(
			(a, b) => a + (b.free / b.available) * 100,
			0
		),
		payment: shelfBlockData.reduce((a, b) => a + b.payment, 0),
		paid: shelfBlockData.reduce((a, b) => a + b.paid, 0),
		payment_percentage: shelfBlockData.reduce(
			(a, b) => a + (b.paid / b.payment) * 100,
			0
		),
		unpaid: shelfBlockData.reduce((a, b) => a + b.payment - b.paid, 0),
	};

	const handleSelectStall = (value: string) => {
		const params = new URLSearchParams(searchParams.toString());
		params.set("stall", value);
		router.push(`/?${params.toString()}`);
	};

	return (
		<tbody>
			{shelfBlockData.map((item) => (
				<tr key={item.type} className="hover:bg-gray-50">
					<td className="border border-gray-200 px-3 py-2 text-center font-medium">
						{item.no}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-left">
						<span
							onClick={() => handleSelectStall(item.type)}
							className="underline cursor-pointer decoration-1"
						>
							{item.type}
						</span>
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center">
						{item.available}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center">
						{item.busy}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center">
						{Math.round((item.busy / item.available) * 100)}%
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center">
						{item.free}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center">
						{Math.round((item.free / item.available) * 100)}%
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center bg-green-50">
						{item.payment}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center bg-green-50">
						{item.paid}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center bg-green-50">
						{Math.round((item.paid / item.payment) * 100)}%
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center bg-red-50">
						{"1"}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center bg-red-50">
						{"2"}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center bg-red-50">
						<span>{"3"}</span>
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center bg-red-50">
						{"4"}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center bg-red-50">
						{"5"}
					</td>
				</tr>
			))}
			<tr className="hover:bg-gray-50">
				<td
					colSpan={2}
					className="border border-gray-200 px-3 py-2 text-center font-semibold text-gray-800"
				>
					жами
				</td>
				<td className="border border-gray-200 px-3 py-2 text-center font-semibold text-gray-800">
					{totalRow.available}
				</td>
				<td className="border border-gray-200 px-3 py-2 text-center font-semibold text-gray-800">
					{totalRow.busy}
				</td>
				<td className="border border-gray-200 px-3 py-2 text-center font-semibold text-gray-800">
					{Math.floor(
						Math.round(totalRow.busy_percentage) / shelfBlockData.length
					)}
					%
				</td>
				<td className="border border-gray-200 px-3 py-2 text-center font-semibold text-gray-800">
					{totalRow.free}
				</td>
				<td className="border border-gray-200 px-3 py-2 text-center font-semibold text-gray-800">
					{Math.floor(
						Math.round(totalRow.free_percentage) / shelfBlockData.length
					)}
					%
				</td>
				<td className="border border-gray-200 px-3 py-2 text-center font-semibold text-gray-800 bg-green-50">
					{totalRow.payment}
				</td>
				<td className="border border-gray-200 px-3 py-2 text-center font-semibold text-gray-800 bg-green-50">
					{totalRow.paid}
				</td>
				<td className="border border-gray-200 px-3 py-2 text-center font-semibold text-gray-800 bg-green-50">
					{Math.floor(
						Math.round(totalRow.payment_percentage) / shelfBlockData.length
					)}
					%
				</td>
				<td className="border border-gray-200 px-3 py-2 text-center font-semibold text-gray-800 bg-red-50">
					{"1"}
				</td>
				<td className="border border-gray-200 px-3 py-2 text-center font-semibold text-gray-800 bg-red-50">
					{"2"}
				</td>
				<td className="border border-gray-200 px-3 py-2 text-center font-semibold text-gray-800 bg-red-50">
					<span>{"3"}</span>
				</td>
				<td className="border border-gray-200 px-3 py-2 text-center font-semibold text-gray-800 bg-red-50">
					{"4"}
				</td>
				<td className="border border-gray-200 px-3 py-2 text-center font-semibold text-gray-800 bg-red-50">
					{"5"}
				</td>
			</tr>
		</tbody>
	);
};

export default TableBody;

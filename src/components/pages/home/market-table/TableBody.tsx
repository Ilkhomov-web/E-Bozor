"use client";
import React from "react";
import { shopsData } from "../../constants";
import { useRouter } from "next/navigation";

type Props = "shop" | "another-shop";

const TableBody = ({ type }: { type: Props }) => {
	const router = useRouter();
	const handleSeller = (value: string) => {
		router.push(`/market/shops/${value}`);
	};
	return (
		<tbody>
			{shopsData.map((item, i) => (
				<tr key={item[1]} className="hover:bg-gray-50">
					<td className="border border-gray-200 px-3 py-2 text-center font-medium">
						{i + 1}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center">
						{item[1]}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center">
						{item[2]}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center">
						{item[3]}
					</td>
					<td className="border border-gray-200 px-3 py-2">
						{type === "shop" ? (
							<span
								onClick={() => handleSeller(item[4])}
								className="cursor-pointer text-blue-600 underline"
							>
								{item[4]}
							</span>
						) : (
							item[4]
						)}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center">
						{item[5]}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center">
						{item[6]}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center">
						{item[7]}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center">
						{item[8]}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center">
						{item[9]}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center">
						{item[10]}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center">
						{item[11]}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center">
						{item[12]}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center">
						{item[13]}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center">
						{item[14]}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center">
						{item[15]}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center">
						{item[16]}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center">
						{item[17]}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center">
						{item[18]}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center">
						{item[19]}
					</td>
					<td className="border border-gray-200 px-3 py-2 text-center">
						{item[20]}
					</td>
				</tr>
			))}
		</tbody>
	);
};

export default TableBody;

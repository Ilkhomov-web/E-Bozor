"use client";
import { Container } from "@/components/Container";
import FilterController from "@/components/FilterController";
import React, { useState } from "react";
import TableHeader from "../market-table/TableHeader";
import TableBody from "../market-table/TableBody";
import Pagination from "@/components/Pagination";
import { useSearchParams } from "next/navigation";
import FilterShops from "@/components/FilterShops";

const AnotherShops = () => {
	const getPage = useSearchParams().get("page");
	const [page, setPage] = useState<number>(Number(getPage) || 1);
	const [selectedPeriod, setSelectedPeriod] = useState<
		"monthly" | "yearly" | "daily"
	>("monthly");
	const [month, setMonth] = useState("");
	const [year, setYear] = useState<string>("");
	const [contract, setContract] = useState("");

	console.log(month, year, contract);

	return (
		<div>
			<Container>
				<div className="border border-border rounded-lg mt-6">
					<FilterController
						selectedPeriod={selectedPeriod}
						setSelectedPeriod={setSelectedPeriod}
						type="shops"
					/>
					<div className="overflow-auto h-[420px] p-6">
						<table className="w-full border-collapse border border-gray-200">
							<TableHeader />
							<TableBody type="another-shop"/>
						</table>
					</div>
				</div>
				{/* pagination */}
				<Pagination page={page} setPage={setPage} />

				{/* filter */}
				<FilterShops
					month={month}
					year={year}
					contract={contract}
					selectedPeriod={selectedPeriod}
					setMonth={setMonth}
					setYear={setYear}
					setContract={setContract}
				/>
			</Container>
		</div>
	);
};

export default AnotherShops;

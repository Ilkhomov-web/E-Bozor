"use client";
import { Container } from "@/components/Container";
import FilterController from "@/components/FilterController";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Save } from "lucide-react";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { months, years } from "../../constants";
import TableHeader from "../market-table/TableHeader";
import TableBody from "../market-table/TableBody";
import Pagination from "@/components/Pagination";
import { useSearchParams } from "next/navigation";

const AnotherShops = () => {
	const getPage = useSearchParams().get('page')
	const [page, setPage] = useState<number>(Number(getPage) || 1)
	const [selectedPeriod, setSelectedPeriod] = useState<
		"monthly" | "yearly" | "daily"
	>("monthly");
	const [getMoth, setGetMonth] = useState("");
	const [getYear, setGetYear] = useState<string>("");
	const [contract, setContract] = useState("");

	console.log(page);
	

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
							<TableBody />
						</table>
					</div>
				</div>
				{/* pagination */}
				<Pagination page={page} setPage={setPage} />

				{/* filter */}
				<div className="flex gap-2 justify-between mb-5">
					<Select value={getYear} onValueChange={(e) => setGetYear(e)}>
						<SelectTrigger className="flex items-center !border-border w-[90px] bg-white py-2 px-3 focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 cursor-pointer">
							<SelectValue placeholder={years[0]} />
						</SelectTrigger>
						<SelectContent className="bg-white">
							{years.map((year) => (
								<SelectItem key={year} value={String(year)}>
									{year}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
					<Select value={contract} onValueChange={(e) => setContract(e)}>
						<SelectTrigger className="flex items-center !border-border w-[180px] bg-white py-2 px-3 focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 cursor-pointer">
							<SelectValue placeholder="шартнома" />
						</SelectTrigger>
						<SelectContent className="bg-white">
							<SelectItem value="design">яратилган</SelectItem>
							<SelectItem value="development">яратилмаган</SelectItem>
						</SelectContent>
					</Select>
					<Select value={getMoth} onValueChange={(e) => setGetMonth(e)}>
						<SelectTrigger className="flex items-center !border-border w-[110px] bg-white py-2 px-3 focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 cursor-pointer">
							<SelectValue placeholder={"ой"} />
						</SelectTrigger>
						<SelectContent className="bg-white">
							{months.map((month) => (
								<SelectItem key={month.value} value={String(month.value)}>
									{month.label}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
					<div className="flex-1 flex justify-end gap-2">
						<Button className="bg-accent hover:bg-[#5daa61] text-white">
							<Save />
							excel
						</Button>
						<Button className="bg-blue-600 text-white hover:bg-blue-700">
							Қайта юклаш{" "}
						</Button>
					</div>
				</div>
			</Container>
		</div>
	);
};

export default AnotherShops;

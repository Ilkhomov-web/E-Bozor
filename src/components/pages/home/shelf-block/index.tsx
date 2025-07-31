"use client";
import { Container } from "@/components/Container";
import FilterController from "./FilterController";
import { useState } from "react";
import FilterRow from "./FilterRow";
import { useSearchParams } from "next/navigation";
import Shelf from "./shelfs";
import TableHeader from "./TableHeader";
import TableBody from "./TableBody";

const ShelftBlock = () => {
	const getDate = new Date();
	const [currentDate, setCurrentDate] = useState<Date | undefined>(getDate);
	const [comparedDate, setComparedDate] = useState<Date | undefined>(getDate);
	const [currentYear, setCurrentYear] = useState<number>(getDate.getFullYear());
	const [currentMonth, setCurrentMonth] = useState<number>(
		getDate.getMonth() + 1
	);
	const [comparedYear, setComparedYear] = useState<number>(
		getDate.getFullYear()
	);
	const [comparedMonth, setComparedMonth] = useState<number>(
		getDate.getMonth()
	);
	const [selectedPeriod, setSelectedPeriod] = useState<
		"daily" | "monthly" | "yearly"
	>("daily");

	const searchParams = useSearchParams();
	const params = searchParams.get("stall");
	console.log(params);

	return !params ? (
		<Container>
			<div className="border border-border rounded-lg my-6">
				<FilterController
					selectedPeriod={selectedPeriod}
					setSelectedPeriod={setSelectedPeriod}
				/>
				{/* table start */}
				<div className="overflow-x-auto p-6">
					<table className="w-full border-collapse border border-gray-200">
						<TableHeader/>
						<TableBody/>
					</table>
				</div>
				{/* table end */}
			</div>
			<FilterRow
				selectedPeriod={selectedPeriod}
				currentDate={currentDate}
				comparedDate={comparedDate}
				currentYear={currentYear}
				currentMonth={currentMonth}
				comparedYear={comparedYear}
				comparedtMonth={comparedMonth}
				setCurrentDate={setCurrentDate}
				setComparedDate={setComparedDate}
				setCurrentYear={setCurrentYear}
				setCurrentMonth={setCurrentMonth}
				setComparedYear={setComparedYear}
				setComparedMonth={setComparedMonth}
			/>
		</Container>
	) : (
		<Shelf params={params} />
	);
};

export default ShelftBlock;

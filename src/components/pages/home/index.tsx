"use client";
import { Container } from "@/components/Container";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import MarketMenu from "@/components/MarketMenu";
import FilterController from "@/components/FilterController";
import FilterRow from "@/components/FilterRow";
import TableHeader from "./TableHeader";
import TableBody from "./TableBody";

const Home = () => {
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
	>("monthly");

	return (
		<div>
			<MarketMenu />
			<Container>
				<div className="border border-border rounded-lg my-6">
					<FilterController
						selectedPeriod={selectedPeriod}
						setSelectedPeriod={setSelectedPeriod}
						type="market"
					/>
					{/* table start */}
					<div className="overflow-x-auto p-6">
						<table className="w-full border-collapse border border-gray-200">
							<TableHeader />
							<TableBody />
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
		</div>
	);
};

export default Home;

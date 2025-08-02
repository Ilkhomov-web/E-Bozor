import React, { SetStateAction } from "react";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "./ui/select";
import { Button } from "./ui/button";
import { Save } from "lucide-react";
import { months, years } from "./pages/constants";

type Props = {
	month: string;
	year: string;
	contract: string;
	selectedPeriod: "monthly" | "yearly" | "daily";
	setMonth: React.Dispatch<SetStateAction<string>>;
	setYear: React.Dispatch<SetStateAction<string>>;
	setContract: React.Dispatch<SetStateAction<string>>;
};

const FilterShops: React.FC<Props> = ({
	month,
	year,
	contract,
	selectedPeriod,
	setMonth,
	setYear,
	setContract,
}) => {
	return (
		<div className="flex gap-2 justify-between mb-5">
			<Select value={year} onValueChange={(e) => setYear(e)}>
				<SelectTrigger className="flex items-center !border-border w-[90px] bg-white py-2 px-3 focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 cursor-pointer">
					<SelectValue placeholder={years[0]} />
				</SelectTrigger>
				<SelectContent className="bg-white">
					{years.map((item) => (
						<SelectItem key={item} value={String(item)}>
							{item}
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
			{selectedPeriod != "yearly" && (
				<Select value={month} onValueChange={(e) => setMonth(e)}>
					<SelectTrigger className="flex items-center !border-border w-[110px] bg-white py-2 px-3 focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 cursor-pointer">
						<SelectValue placeholder={"ой"} />
					</SelectTrigger>
					<SelectContent className="bg-white">
						{months.map((item) => (
							<SelectItem key={item.value} value={String(item.value)}>
								{item.label}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			)}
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
	);
};

export default FilterShops;

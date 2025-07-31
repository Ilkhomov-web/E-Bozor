import React, { useState } from "react";
import { Button } from "./ui/button";
import { ChevronLeft, ChevronRight, CirclePlus } from "lucide-react";
import { Calendar22 } from "./ui/date-picker";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "./ui/select";
import { Dialog, DialogTrigger } from "./ui/dialog";
import CreateShelf from "./pages/stall/stalls/CreateShelf";

const FilterStall = () => {
	const [currentDate, setCurrentDate] = useState<Date | undefined>(new Date());
	const [comparedDate, setComparedDate] = useState<Date | undefined>(
		new Date()
	);

	const changeDate = (days: number, date: Date | undefined, type: string) => {
		const newDate = date ? new Date(date) : new Date();
		newDate.setDate(newDate.getDate() + days);
		if (type === "current") {
			setCurrentDate(newDate);
		} else if (type === "compared") {
			setComparedDate(newDate);
		}
	};
	return (
		<div className="flex gap-2 w-full">
			<div className="flex border border-border rounded-sm overflow-hidden">
				<Button
					onClick={() => changeDate(-1, currentDate, "current")}
					className="rounded-none"
					variant={"secondary"}
				>
					<ChevronLeft />
				</Button>
				<Calendar22 date={currentDate} setDate={setCurrentDate} />
				<Button
					onClick={() => changeDate(1, currentDate, "current")}
					className="rounded-none"
					variant={"secondary"}
				>
					<ChevronRight />
				</Button>
			</div>

			<div className="flex border border-border rounded-sm overflow-hidden">
				<Button
					onClick={() => changeDate(-1, comparedDate, "compared")}
					className="rounded-none"
					variant={"secondary"}
				>
					<ChevronLeft />
				</Button>
				<Calendar22 date={comparedDate} setDate={setCurrentDate} />
				<Button
					onClick={() => changeDate(1, comparedDate, "compared")}
					className="rounded-none"
					variant={"secondary"}
				>
					<ChevronRight />
				</Button>
			</div>

			<Select>
				<SelectTrigger className="flex items-center !border-border w-[180px] bg-white py-2 px-3 focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 cursor-pointer">
					<SelectValue placeholder="тўлов ҳолати" />
				</SelectTrigger>
				<SelectContent className="bg-white">
					<SelectItem value="design">тўланган</SelectItem>
					<SelectItem value="development">тўланмаган</SelectItem>
				</SelectContent>
			</Select>

			<Select>
				<SelectTrigger className="flex items-center !border-border w-[180px] bg-white py-2 px-3 focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 cursor-pointer">
					<SelectValue placeholder="Блокни танланг" />
				</SelectTrigger>
				<SelectContent className="bg-white">
					<SelectItem value="design">Design</SelectItem>
					<SelectItem value="development">Development</SelectItem>
					<SelectItem value="marketing">Marketing</SelectItem>
				</SelectContent>
			</Select>

			<Select>
				<SelectTrigger className="flex items-center !border-border w-[180px] bg-white py-2 px-3 focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 cursor-pointer">
					<SelectValue placeholder="Блокни танланг" />
				</SelectTrigger>
				<SelectContent className="bg-white">
					<SelectItem value="design">Design</SelectItem>
					<SelectItem value="development">Development</SelectItem>
					<SelectItem value="marketing">Marketing</SelectItem>
				</SelectContent>
			</Select>

			<div className="flex-1 flex justify-end"></div>
			<Dialog>
				<DialogTrigger asChild>
					<Button className="h-9 flex items-center" variant={"link"}>
						<CirclePlus />
						<p className="mt-[-2px]">қўшиш</p>
					</Button>
				</DialogTrigger>
				<CreateShelf />
			</Dialog>
		</div>
	);
};

export default FilterStall;

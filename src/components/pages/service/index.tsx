'use client'

import MarketMenu from "@/components/MarketMenu";
import { Container } from "@/components/Container";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, CirclePlus } from "lucide-react";
import { Calendar22 } from "@/components/ui/date-picker";
import { serviceData } from "../constants";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import CreateServices from "./_serviceComponents/CreateServices";

const Service = () => {

	const totalNumber = serviceData.reduce((acc, item) => acc + item.number, 0);
	const totalPaid = serviceData.reduce((acc, item) => acc + item.paid, 0);

	const router = useRouter();

	const handleSlugNavigation = (slug: string) => {
		const params = new URLSearchParams(window.location.search);
		router.push(`/service/${slug}?${params.toString()}`);
	};

	const [current, setCurrent] = useState<Date | undefined>(new Date())
	const [compared, setCompared] = useState<Date | undefined>(new Date())

	const changeDate = (days: number, date: Date | undefined, type: string) => {
		const newDate = date ? new Date(date) : new Date();
		newDate.setDate(newDate.getDate() + days);
		if (type === "current") {
			setCurrent(newDate);
		} else if (type === "compared") {
			setCompared(newDate);
		}
	};

	return (
		<>
			<MarketMenu />

			<Container className="md:py-6 md:space-y-6">
				<div className="flex flex-col bg-white md:rounded-lg md:border border-border">
					<div className="md:p-6 overflow-x-auto">
						<table className="w-full border-collapse border border-gray-200 md:rounded-lg">
							<thead className="bg-gray-50">
								<tr>
									<th className="border border-gray-200 px-3 py-2 text-center font-bold text-gray-800 text-sm">
										№
									</th>
									<th className="border border-gray-200 px-40 py-2 text-center font-bold text-gray-800 text-sm">
										Xizmat turlari
									</th>
									<th className="border border-gray-200 px-3 py-2 text-center font-bold text-gray-800 text-sm">
										soni
									</th>
									<th className="border border-gray-200 px-3 py-2 text-center font-bold text-gray-800 text-sm">
										{`to'langan`}
									</th>
								</tr>
							</thead>

							<tbody>
								{serviceData.map((item) => (
									<tr
										key={item.no}
										className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm"
									>
										<td className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm">
											{item.no}
										</td>

										<td
											onClick={() => handleSlugNavigation('item')}
											className="border border-gray-200 px-3 py-2 text-left font-semibold text-sm text-gray-700 underline cursor-pointer"
										>
											{item.type}
										</td>

										<td className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm">
											{item.number}
										</td>
										<td className="border border-gray-200 px-3 py-2 text-center font-semibold text-sm">
											{item.paid.toLocaleString("ru-RU")}
										</td>
									</tr>
								))}
							</tbody>

							<tfoot>
								<tr>
									<td className="border border-gray-200 px-3 py-2"></td>
									<td className="border border-gray-200 px-3 py-2 text-center text-gray-800 font-bold text-sm">
										{serviceData.length}
									</td>
									<td className="border border-gray-200 px-3 py-2 text-center text-gray-800 font-bold text-sm">
										{totalNumber}
									</td>
									<td className="border border-gray-200 px-3 py-2 text-center text-gray-800 font-bold text-sm">
										{totalPaid.toLocaleString("ru-RU")}
									</td>
								</tr>
							</tfoot>
						</table>
					</div>


				</div>
				<div className='bg-white md:rounded-lg md:border border-border p-6'>
					<div className="flex flex-wrap justify-center gap-2 flex-row items-center md:justify-between">
						<div>
							<p>сана</p>
							<div className="flex border border-border rounded-sm overflow-hidden">
								<Button
									onClick={() => changeDate(-1, current, "current")}
									className="rounded-none"
									variant={"secondary"}
								>
									<ChevronLeft />
								</Button>
								<Calendar22 date={current} setDate={setCurrent} />
								<Button
									onClick={() => changeDate(1, current, "current")}
									className="rounded-none"
									variant={"secondary"}
								>
									<ChevronRight />
								</Button>
							</div>
						</div>

						<div>
							<p>таққослаш санаси</p>
							<div className="flex border border-border rounded-sm overflow-hidden">
								<Button
									onClick={() => changeDate(-1, compared, "compared")}
									className="rounded-none"
									variant={"secondary"}
								>
									<ChevronLeft />
								</Button>
								<Calendar22 date={compared} setDate={setCompared} />
								<Button
									onClick={() => changeDate(1, compared, "compared")}
									className="rounded-none"
									variant={"secondary"}
								>
									<ChevronRight />
								</Button>
							</div>
						</div>
						<div className="flex justify-  mt-4 md:ml-auto">
							<Dialog>
								<DialogTrigger asChild>
									<Button className="h-9 flex items-center" variant={"link"}>
										<CirclePlus className="mr-1" />
										<p className="mt-[-2px]">қўшиш</p>
									</Button>
								</DialogTrigger>
								<CreateServices />
							</Dialog>
						</div>
					</div>

				</div>
			</Container>
		</>
	);
};

export default Service;

"use client";
import React from "react";
import { Container } from "@/components/Container";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import FilterStall from "../../../FilterStall";
import ShelfTable from "./ShelfTable";

const Shelf = () => {
	const searchParams = useSearchParams();
	const router = useRouter();

	const btns = [1, 2, 3, 4, 5, 6, 7];
	const getPage = useSearchParams().get("page");
	const page = getPage ? Number(getPage) : 1;

	const handlePagination = (value: number) => {
		const params = new URLSearchParams(searchParams.toString());
		const url = String(value);
		params.set("page", url);
		router.push(`?${params.toString()}`);
	};

	return (
		<Container className="mt-7 mb-5">
			<p className="text-[22px] text-black font-semibold mb-5">
				"PASTDARG`OM MEVA-SABZAVOT DEHQON BOZORI" MCHJга қарашли полиз айвон
				рўйхати
			</p>
			<div className="border border-gray-200 overflow-hidden rounded-[12px]">
				<div className="overflow-hidden">
					<ShelfTable />
				</div>
			</div>

			<div className="flex items-center justify-between">
				<div className="flex items-center pt-2 pb-[10px]">
					<Button
						onClick={() => handlePagination(page != 1 ? page - 1 : page)}
						className="rounded-[0px] w-8 h-[35px] border-gray-200 shadow-none"
						variant={"outline"}
					>
						<ChevronLeft />
					</Button>
					{btns?.map((item) => (
						<Button
							onClick={() => handlePagination(item)}
							key={item}
							className="rounded-[0px] w-8 h-[35px] border-gray-200 shadow-none"
							variant={item === page ? "link" : "outline"}
						>
							{item}
						</Button>
					))}
					<Button
						onClick={() =>
							handlePagination(page !== btns.length ? page + 1 : page)
						}
						className="rounded-[0px] w-8 h-[35px] border-gray-200 shadow-none"
						variant={"outline"}
					>
						<ChevronRight />
					</Button>
				</div>
				<p className="text-">
					Умумий <span className="font-bold">672</span> тa ёзувларнинг{" "}
					<span className="font-bold">1</span> дан{" "}
					<span className="font-bold">100</span> гачаси кўрсатилмоқда
				</p>
			</div>

			{/* filter */}
			<FilterStall />
		</Container>
	);
};

export default Shelf;

"use client";
import React, { useState } from "react";
import { Container } from "@/components/Container";
import { useSearchParams } from "next/navigation";
import FilterStall from "../../../FilterStall";
import ShelfTable from "./ShelfTable";
import Pagination from "@/components/Pagination";

const Shelf = () => {
	const searchParams = useSearchParams();
	const getPage = searchParams.get('page')
	const [page, setPage] = useState<number>(Number(getPage) || 1)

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
			<Pagination page={page} setPage={setPage}/>
			<FilterStall />
		</Container>
	);
};

export default Shelf;

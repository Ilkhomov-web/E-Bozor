import { useRouter, useSearchParams } from "next/navigation";
import React, { FC } from "react";
import { Button } from "./ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
	page: number,
	setPage: React.Dispatch<React.SetStateAction<number>>
}

const Pagination: FC<Props> = ({page, setPage}) => {
	const searchParams = useSearchParams();
	const router = useRouter();
	const btns = [1, 2, 3, 4, 5, 6, 7];

	const handlePagination = (value: number) => {
		const params = new URLSearchParams(searchParams.toString());
		const url = String(value);
		params.set("page", url);
		router.push(`?${params.toString()}`);
		setPage(value)
	};
	return (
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
	);
};

export default Pagination;

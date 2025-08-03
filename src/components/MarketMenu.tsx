"use client";
import Link from "next/link";
import { marketLinks } from "./pages/constants";
import { usePathname } from "next/navigation";

const MarketMenu = () => {
	const path = usePathname();

	return (
		<div className="flex justify-between items-center border-border border-b">
			{marketLinks.map((link) => {
				const active = path === '/stall' ? '/stall' : path === '/service' ? '/service' : '/market';
				return (
					<Link
						href={link.href}
						key={link.href}
						className={`text-center text-sm md:text-lg border-border w-full py-2  hover:bg-white ${
							link.className
						} ${active === link.href ? "bg-white" : "bg-bg"}`}
					>
						{link.name}
					</Link>
				);
			})}
		</div>
	);
};

export default MarketMenu;

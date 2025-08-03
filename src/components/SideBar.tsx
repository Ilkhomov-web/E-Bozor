"use client";

import type * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut } from "lucide-react";

import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupContent,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarRail,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { sidebar } from "./header/constants";
import LanguageSwitcher from "./LanguageSwitcher";

export function SideBar({ ...props }: React.ComponentProps<typeof Sidebar>) {
	const pathname = usePathname();

	const handleLogout = () => {
		// Logout logikangizni shu yerga qo'shing
		console.log("Logout clicked");
	};

	return (
		<Sidebar variant="floating" collapsible="icon" className="" {...props}>
			<SidebarHeader className="border-b border-sidebar-border md:mb-3">
				<div className="py-6 px-4 text-center ">
					<h6 className="block antialiased tracking-normal font-sans text-base font-semibold leading-relaxed text-sidebar-foreground uppercase group-data-[collapsible=icon]:hidden">
						Soqani Tula Bolajon
					</h6>
				</div>
			</SidebarHeader>

			<SidebarContent>
				<SidebarGroup>
					<SidebarGroupContent>
						<SidebarMenu className="gap-1">
							{sidebar.map((item, index) => {
								const isActive = pathname === item.link;
								const activeLink =
									pathname === "/payment"
										? "/payment"
										: pathname === "/map"
											? "/map"
											: "/";

								return (
									<SidebarMenuItem key={index}>
										<SidebarMenuButton
											asChild
											isActive={isActive}
											tooltip={item.name}
											className={`font-bold text-xs py-3 uppercase transition-all ${activeLink === item.link
												? "bg-gradient-to-r from-green-600 to-green-400 !text-white hover:from-green-600 hover:to-green-500"
												: "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
												}`}
										>
											<Link
												href={item.link}
												className="flex items-center group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0 gap-4 group-data-[collapsible=icon]:gap-0 px-4 h-12"
											>
												<div className="w-6 h-6 flex items-center justify-center shrink-0">
													<item.icon className="w-full h-full" />
												</div>
												<span className="group-data-[collapsible=icon]:hidden">
													{item.name}
												</span>
											</Link>
										</SidebarMenuButton>
									</SidebarMenuItem>
								);
							})}
							<div className="flex items-center ml-3">
								<div className="block md:hidden">
									<LanguageSwitcher />
								</div>
							</div>
						</SidebarMenu>
					</SidebarGroupContent>
				</SidebarGroup>
			</SidebarContent>

			<SidebarFooter className="">
				<div className="group-data-[collapsible=icon]:hidden">
					<Separator className="mb-1" />
				</div>
				<SidebarMenu>
					<SidebarMenuItem>
						<SidebarMenuButton
							asChild
							tooltip="Logout"
							className="w-full justify-center gap-3 text-red-600 hover:text-red-700 hover:bg-red-100 transition-colors duration-200 font-medium group-data-[collapsible=icon]:justify-center"
						>
							<button
								onClick={handleLogout}
								className="flex items-center gap-3"
							>
								<LogOut size={18} className="shrink-0" />
								<span className="group-data-[collapsible=icon]:hidden">
									Logout
								</span>
							</button>
						</SidebarMenuButton>
					</SidebarMenuItem>
				</SidebarMenu>
			</SidebarFooter>

			<SidebarRail />
		</Sidebar>
	);
}

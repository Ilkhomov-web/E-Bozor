'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { sidebar } from './header/constants'
import { Button } from './ui/button'
import { LogOut } from 'lucide-react'
import { Separator } from '@radix-ui/react-select'

const SideBar = () => {
	const pathname = usePathname()

	return (
		<div className='flex flex-col h-full'>
			<div className='relative'>
				<div className='py-6 px-8 text-center'>
					<h6 className='block antialiased tracking-normal font-sans text-base font-semibold leading-relaxed text-blue-gray-900 uppercase'>
						Soqani Tula Bolajon
					</h6>
				</div>
			</div>

			<div className='m-4'>
				<div className='mb-4 flex flex-col gap-1'>
					{sidebar.map((item, index) => {
						const isActive = pathname === item.link
						return (
							<Link
								href={item.link}
								key={index}
								className={`align-middle select-none font-sans font-bold text-center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-blue-gray-500 w-full flex items-center gap-4 px-4 uppercase  ${isActive
									? 'from-green-600 to-green-400 text-white bg-gradient-to-tr'
									: 'hover:bg-bg-primary text-text-blue-gray-500'
									}`}
							>
								<item.icon size={18} />
								<span>{item.name}</span>
							</Link>
						)
					})}
				</div>

			</div>
			<div className="m-4 mt-auto">
				<Separator className="mb-4" />
				<Button
					variant="ghost"
					className="w-full justify-center gap-3 text-red-600 hover:text-red-700 hover:bg-red-100 transition-colors duration-200 font-medium"
					onClick={() => {
						// Add your logout logic here
						console.log("Logout clicked")
					}}
				>
					<LogOut size={18} />
					<span>Logout</span>
				</Button>
			</div>
		</div>
	)
}

export default SideBar

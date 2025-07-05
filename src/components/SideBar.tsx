'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { sidebar } from './header/constants'

const SideBar = () => {
	const pathname = usePathname()

	return (
		<div className='flex flex-col'>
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
								className={`align-middle select-none font-sans font-bold text-center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-blue-gray-500 w-full flex items-center gap-4 px-4 uppercase  ${
									isActive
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

				<div className='my-4 mx-3.5 flex flex-col gap-1'>
					<h3 className=''>Logout</h3>
				</div>
			</div>
		</div>
	)
}

export default SideBar

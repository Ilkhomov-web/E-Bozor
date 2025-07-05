'use client'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { sidebar } from './header/constants'

const SideBar = () => {
	const pathname = usePathname()

	return (
		<div className='flex gap-10 flex-col px-6 py-4'>
			<Image src='/icon/logo.svg' alt='logo' width={100} height={100} />

			<div className='flex flex-col gap-1'>
				{sidebar.map((item, index) => {
					const isActive = pathname === item.link
					return (
						<Link
							href={item.link}
							key={index}
							className={`flex items-center gap-3 cursor-pointer hover:border-text p-2.5 hover:bg-white hover:text-secondary rounded-full ${
								isActive && 'border-text bg-white text-secondary'
							}`}
						>
							<item.icon size={18} />
							<span>{item.name}</span>
						</Link>
					)
				})}
			</div>
		</div>
	)
}

export default SideBar

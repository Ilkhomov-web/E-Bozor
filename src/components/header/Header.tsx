'use client'

import { usePathname } from 'next/navigation'
import { Breadcrumb } from '../Breadcrumb'
import LanguageSwitcher from '../LanguageSwitcher'

export default function Header() {
	const pathname = usePathname()
	const breadcrumbLinks = () => {
		switch (pathname) {
			case '/payment':
				return [
					{ label: 'Markets', link: '/' },
					{ label: 'Payment', link: '/payment' },
				]
			case '/map':
				return [
					{ label: 'Markets', link: '/' },
					{ label: 'Map', link: '/map' },
				]
			default:
				return [
					{ label: 'Tula', link: '/' },
					{ label: 'Markets', link: '/' },
				]
		}
	}
	return (
		<header className='flex flex-col-reverse justify-between gap-6 md:flex-row md:items-center'>
			<div className=''>
				<Breadcrumb links={breadcrumbLinks()} />
			</div>

			<div className='flex items-center gap-4'>
				<LanguageSwitcher />

				{/* <div className='flex items-center justify-center min-w-5 min-h-5 rounded-full'>
					S
				</div> */}
			</div>
		</header>
	)
}

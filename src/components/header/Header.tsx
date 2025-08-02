'use client'

import { usePathname } from 'next/navigation'
import { Breadcrumb } from '../Breadcrumb'
import LanguageSwitcher from '../LanguageSwitcher'
import ProfileComponent from './_headerComponents/profileComponent'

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
					{ label: 'Shop', link: '/' },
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

				<ProfileComponent />
			</div>
		</header>
	)
}

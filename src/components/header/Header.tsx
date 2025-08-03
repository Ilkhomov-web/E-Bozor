'use client'

import { usePathname } from 'next/navigation'
import { Breadcrumb } from '../Breadcrumb'
import LanguageSwitcher from '../LanguageSwitcher'
import ProfileComponent from './_headerComponents/profileComponent'
import { SidebarTrigger } from '../ui/sidebar'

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
		<header className="flex items-center w-full gap-6">
			<SidebarTrigger className='md:hidden block' />
			<div className="md:block hidden">
				<Breadcrumb links={breadcrumbLinks()} />
			</div>

			<div className="flex items-center gap-4 ml-auto">
				<div className='hidden md:block'>
					<LanguageSwitcher />
				</div>
				<ProfileComponent />
			</div>
		</header>
	)
}

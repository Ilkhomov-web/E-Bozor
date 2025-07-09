'use client'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { marketLinks } from '../constants'

const MarketMenu = () => {
	const router = useRouter()
	const searchParams = useSearchParams()
	const active = searchParams.get('blocks') || marketLinks[0].href

	const handleClick = (name: string) => {
		const params = new URLSearchParams(searchParams)
		params.set('blocks', name)
		router.push(`?${params.toString()}`)
	}
	return (
		<div className='flex justify-between items-center border-border border-b-2'>
			{marketLinks.map(link => (
				<Link
					href={`?blocks=${link.href}`}
					key={link.href}
					onClick={() => handleClick(link.href)}
					className={`text-center border-border w-full py-2  hover:bg-white ${
						link.className
					} ${active == link.href ? 'bg-white' : 'bg-bg'}`}
				>
					{link.name}
				</Link>
			))}
		</div>
	)
}

export default MarketMenu

'use client'
import { ClassValue } from 'clsx'
import { ChevronRight } from 'lucide-react'
import Link from 'next/link'

import { cn } from '@/lib/utils'

interface Props {
	links: { label: string; link: string; className?: ClassValue }[]
	iconColor?: string
}

export const Breadcrumb = ({ links, iconColor }: Props) => {
	return (
		<div className='flex flex-wrap min-w-fit items-center gap-5 md:text-xl text-sm'>
			{links.map((link, i) =>
				i !== links.length - 1 ? (
					<div
						className='flex min-w-fit items-center gap-3 text-[#6C6C6C]'
						key={i}
					>
						<Link className={cn(link.className, 'min-w-fit')} href={link.link}>
							{link.label}
						</Link>
						<ChevronRight color={iconColor} size={12} />
					</div>
				) : (
					<span className='!text-[#A5A2A2CC] min-w-fit' key={i}>
						{link.label}
					</span>
				)
			)}
		</div>
	)
}

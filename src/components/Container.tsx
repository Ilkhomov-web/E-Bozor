import { ReactNode } from 'react'

import { ClassValue } from 'clsx'

import { cn } from '@/lib/utils'

export const Container = ({
	className,
	children,
}: {
	className?: ClassValue
	children: ReactNode
}) => {
	return <div className={cn('h-full w-full md:px-8', className)}>{children}</div>
}

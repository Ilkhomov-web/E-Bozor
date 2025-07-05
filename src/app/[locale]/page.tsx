import Home from '@/components/pages/home'
import { setRequestLocale } from 'next-intl/server'
import { use } from 'react'

export default function HomePage({
	params,
}: {
	params: Promise<{ locale: string }>
}) {
	const { locale } = use(params)
	// Enable static rendering
	setRequestLocale(locale)

	return <Home />
}

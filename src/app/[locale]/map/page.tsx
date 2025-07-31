import Map from '@/components/pages/map'
import { setRequestLocale } from 'next-intl/server'
import { use } from 'react'

export default function MapPage({
	params,
}: {
	params: Promise<{ locale: string }>
}) {
	const { locale } = use(params)
	// Enable static rendering
	setRequestLocale(locale)

	return <Map />
}

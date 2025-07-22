import Header from '@/components/header/Header'
import SideBar from '@/components/SideBar'
import { routing } from '@/i18n/routing'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { NextIntlClientProvider, hasLocale } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import { Roboto } from 'next/font/google'
import { notFound } from 'next/navigation'
import '../globals.css'

// const geistSans = Geist({
// 	variable: '--font-geist-sans',
// 	subsets: ['latin'],
// })

const roboto = Roboto({
	variable: '--font-roboto',
	subsets: ['latin'],
})

export default async function RootLayout({
	children,
	params,
}: {
	children: React.ReactNode
	params: Promise<{ locale: string }>
}) {
	// Ensure that the incoming `locale` is valid
	const { locale } = await params
	if (!hasLocale(routing.locales, locale)) {
		notFound()
	}

	// Enable static rendering
	setRequestLocale(locale)

	return (
		<html lang={locale} dir='ltr' suppressHydrationWarning>
			<head>
				<link rel='icon' href='/favicon.ico' />
			</head>
			<body
				className={`${roboto.variable} antialiased`}
				suppressHydrationWarning
			>
				<NextIntlClientProvider>
					<div className='h-screen flex bg-bg overflow-hidden'>
						<div className='fixed inset-y-4 left-4 z-20 h-[calc(100vh-32px)] w-72 rounded-xl border border-border bg-white shadow-sm'>
							<SideBar />
						</div>

						<div className='flex-1 flex flex-col xl:ml-80 p-4 overflow-hidden'>
							<div className='sticky top-4 z-30 w-full backdrop-blur-2xl bg-white/80 border border-white/80 rounded-xl shadow-md px-4 py-3'>
								<Header />
							</div>

							<div className='mt-8 flex-1 overflow-y-auto rounded-xl'>
								<div className='min-h-fit bg-white border overflow-hidden border-border shadow-sm rounded-xl'>
									{children}
								</div>
							</div>
						</div>
					</div>
				</NextIntlClientProvider>
				<Analytics />
				<SpeedInsights />
			</body>
		</html>
	)
}

// export async function generateMetadata({
// 	params,
// }: {
// 	params: { locale: string }
// }): Promise<Metadata> {
// 	const { locale } = await params
// 	const t = await getTranslations({ locale, namespace: 'Metadata' })

// 	return {
// 		title: t('title'),
// 		description: t('description'),
// 		keywords: t('keywords'),
// 	}
// }

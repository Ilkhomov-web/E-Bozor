import Header from '@/components/header/Header'
import SideBar from '@/components/SideBar'
import { routing } from '@/i18n/routing'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { NextIntlClientProvider, hasLocale } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import { Geist_Mono } from 'next/font/google'
import { notFound } from 'next/navigation'
import '../globals.css'

// const geistSans = Geist({
// 	variable: '--font-geist-sans',
// 	subsets: ['latin'],
// })

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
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
		<html lang={locale} dir={'ltr'} suppressHydrationWarning>
			<head>
				<link rel='icon' href='/favicon.ico' />
			</head>
			<body
				className={`${geistMono.variable} antialiased`}
				suppressHydrationWarning
			>
				<NextIntlClientProvider>
					<div className='flex h-screen overflow-hidden p-4'>
						{/* Sidebar - sticky */}
						<div className='fixed z-20 h-[calc(100vh-20px)] w-[25%]'>
							<SideBar />
						</div>

						<div className='ml-[25%] w-[75%] pl-2'>
							<div className='relative h-full bg-bg-secondary shadow-2xl shadow-border rounded-2xl overflow-hidden'>
								<div className='sticky top-0 z-30 w-full bg-bg-secondary rounded-t-2xl'>
									<Header />
								</div>

								{/* Scrollable content */}
								<div className='h-full overflow-y-auto px-4 pb-4'>
									<div className='mt-4'>{children}</div>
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

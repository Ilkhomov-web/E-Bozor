import { ThemeProvider } from '@/components/theme-provider'
import { routing } from '@/i18n/routing'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { NextIntlClientProvider, hasLocale } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import { Geist, Geist_Mono } from 'next/font/google'
import { notFound } from 'next/navigation'
import '../globals.css'

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin'],
})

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
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}
				suppressHydrationWarning
			>
				<ThemeProvider
					attribute='class'
					defaultTheme='dark'
					enableSystem
					disableTransitionOnChange
				>
					<NextIntlClientProvider>{children}</NextIntlClientProvider>
				</ThemeProvider>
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

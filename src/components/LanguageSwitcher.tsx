'use client'

import { usePathname, useRouter } from '@/i18n/navigation'
import { useLocale } from 'next-intl'

const LanguageSwitcher = () => {
	const router = useRouter()
	const locale = useLocale()
	const pathname = usePathname()

	const changeLanguage = (newLanguage: string) => {
		document.cookie = `NEXT_LOCALE=${newLanguage}; path=/;`

		const segments = pathname.split('/')
		if (['ru', 'uz'].includes(segments[1])) {
			segments[1] = newLanguage
		} else {
			segments.splice(1, 0, newLanguage)
		}

		router.push(segments.join('/'), { scroll: false })
		router.refresh()
	}

	return (
		<div className='flex gap-2'>
			<p
				onClick={() => changeLanguage('uz')}
				className={`cursor-pointer hover:opacity-100 duration-200 ${
					locale === 'uz' ? 'opacity-100' : 'opacity-40'
				} font-medium`}
			>
				UZ
			</p>
			<div className='border-l h-4 opacity-40' />
			<p
				onClick={() => changeLanguage('ru')}
				className={`cursor-pointer hover:opacity-100 duration-200 ${
					locale === 'ru' ? 'opacity-100' : 'opacity-40'
				} font-medium`}
			>
				RU
			</p>
		</div>
	)
}

export default LanguageSwitcher

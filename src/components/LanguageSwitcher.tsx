"use client"

import { usePathname, useRouter } from "@/i18n/navigation"
import { useLocale } from "next-intl"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ChevronDown, Globe } from "lucide-react"

const LanguageSwitcher = () => {
  const router = useRouter()
  const locale = useLocale()
  const pathname = usePathname()

  const changeLanguage = (newLanguage: string) => {
    document.cookie = `NEXT_LOCALE=${newLanguage}; path=/;`
    const segments = pathname.split("/")
    if (["ru", "uz"].includes(segments[1])) {
      segments[1] = newLanguage
    } else {
      segments.splice(1, 0, newLanguage)
    }
    router.push(segments.join("/"), { scroll: false })
    router.refresh()
  }

  const languages = [
    {
      code: "uz",
      name: "Ўзбекча",
      flag: "🇺🇿",
    },
    {
      code: "ru",
      name: "Русский",
      flag: "🇷🇺",
    },
  ]

  const currentLang = languages.find((lang) => lang.code === locale)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="h-8 w-[5.5rem] px-3 text-sm font-medium text-gray-600 hover:text-gray-800 hover:bg-gray-50 border-none outline-none focus:ring-0 focus:outline-none"
        >
          <Globe className="h-4 w-4 mr-2 text-gray-500" />
          <span className="font-medium text-gray-700">{currentLang?.code.toUpperCase()}</span>
          <ChevronDown className="h-4 w-4 ml-1 text-gray-500" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-32 bg-white border border-gray-200 shadow-lg rounded-md p-1"
        sideOffset={4}
      >
        {languages.map((language) => (
          <DropdownMenuItem
            key={language.code}
            onClick={() => changeLanguage(language.code)}
            className={`flex items-center gap-3 px-3 py-2 rounded-sm cursor-pointer transition-colors duration-150 ${
              locale === language.code
                ? "bg-gray-100 text-gray-900 font-medium"
                : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
            }`}
          >
            <span className="text-base">{language.flag}</span>
            <span className="text-sm">{language.name}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default LanguageSwitcher

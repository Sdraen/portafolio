import { ChevronDown } from "lucide-react"
import Link from "next/link"
import { htmlLanguages, languageNames, locales, localizedPath, type Locale } from "@/lib/i18n"

type LanguageSwitcherProps = {
  locale: Locale
  path?: string
  label: string
}

function ChileFlag() {
  return (
    <svg className="language-flag" viewBox="0 0 28 20" aria-hidden="true">
      <path fill="#fff" d="M0 0h28v10H0z" /><path fill="#d52b1e" d="M0 10h28v10H0z" /><path fill="#0039a6" d="M0 0h10v10H0z" />
      <path fill="#fff" d="m5 2.2.7 1.9 2 .1-1.6 1.2.6 2L5 6.2 3.3 7.4l.6-2-1.6-1.2 2-.1z" />
    </svg>
  )
}

export function LanguageSwitcher({ locale, path = "", label }: LanguageSwitcherProps) {
  return (
    <details className="language-switcher">
      <summary aria-label={`${label}: ${languageNames[locale]}`} title={label}>
        {locale === "es" && <ChileFlag />}
        <span lang={htmlLanguages[locale]}>{locale === "es" ? "ES" : languageNames[locale]}</span>
        <ChevronDown aria-hidden="true" />
      </summary>
      <div className="language-menu" aria-label={label}>
        {locales.map(option => (
          <Link
            key={option}
            href={localizedPath(option, path)}
            hrefLang={htmlLanguages[option]}
            lang={htmlLanguages[option]}
            aria-current={option === locale ? "page" : undefined}
          >
            {option === "es" && <ChileFlag />}
            <strong>{languageNames[option]}</strong>
          </Link>
        ))}
      </div>
    </details>
  )
}

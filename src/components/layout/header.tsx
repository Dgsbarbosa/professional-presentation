
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  dictionary,
  type Locale,
} from "@/src/lib/i18n";

export default function Header({
  locale,
}: {
  locale: Locale;
}) {
  const content = dictionary[locale];

  return (
    <header className="site-header">
      <div className="container header-content">
        <Link
          href={`/${locale}`}
          className="brand group inline-flex items-baseline whitespace-nowrap"
        >
          <span className="brand-accent">D</span>
          <span className="hidden lg:inline-block max-w-0 opacity-0 overflow-hidden text-foreground align-bottom transition-all duration-300 ease-out group-hover:max-w-[8ch] group-hover:opacity-100 group-hover:pr-3">
            ouglas
          </span>
          <span className="brand-accent">B</span>
          <span className="hidden lg:inline-block max-w-0 opacity-0 overflow-hidden text-foreground align-bottom transition-all duration-300 ease-out group-hover:max-w-[8ch] group-hover:opacity-100">
            arbosa
          </span>
          <span className="brand-accent">.</span>
        </Link>

        <nav className="desktop-nav" aria-label="Navegação principal">
          {content.navigation.map((item) => (
            <Link
              key={item.href}
              href={`/${locale}/${item.href}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <Link
            href={`/${content.languageHref}`}
            className="language-switch"
            aria-label={
              locale === "pt"
                ? "Switch to English"
                : "Mudar para português"
            }
          >
            {content.languageLabel}
          </Link>

          <Link
            href={`/${locale}/contato`}
            className="header-contact"
          >
            {locale === "pt" ? "Contato" : "Contact"}
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </header>
  );
}

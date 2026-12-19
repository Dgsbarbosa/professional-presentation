
import Link from "next/link";
import { dictionary, type Locale } from "@/src/lib/i18n";

export default function Footer({
  locale,
}: {
  locale: Locale;
}) {
  const content = dictionary[locale];

  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <Link href={`/${locale}`} className="brand">
          DB<span>.</span>
        </Link>

        <p>
          © {new Date().getFullYear()} Douglas Barbosa.
          {" "}{content.copyright}
        </p>

        <span>{content.footer}</span>
      </div>
    </footer>
  );
}

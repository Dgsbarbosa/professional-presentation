
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Layers3,
} from "lucide-react";

import Header from "@/src/components/layout/header";
import Footer from "@/src/components/layout/footer";
import { dictionary } from "@/src//lib/i18n";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (locale !== "pt" && locale !== "en") {
    notFound();
  }

  const t = dictionary[locale].home;

  const icons = [
    BriefcaseBusiness,
    Layers3,
    Code2,
  ];

  return (
    <main>
      <Header locale={locale} />

      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="availability">
              <span className="availability-dot" />
              {t.availability}
            </div>

            <p className="eyebrow">{t.eyebrow}</p>

            <h1>{t.title}</h1>

            <p className="hero-description">
              {t.description}
            </p>

            <div className="hero-actions">
              <Link
                href={`/${locale}/sobre`}
                className="button button-primary"
              >
                {t.primary}
                <ArrowUpRight size={17} />
              </Link>

              <Link
                href={`/${locale}/projetos`}
                className="button button-secondary"
              >
                {t.secondary}
                <ArrowRight size={17} />
              </Link>
            </div>

            <a href="#expertise" className="scroll-indicator">
              <ArrowDown size={16} />
              <span>{t.scroll}</span>
            </a>
          </div>

          <div className="hero-visual">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />

            <div className="visual-card">
              <span className="visual-card-label">
                {t.profileLabel}
              </span>

              <div className="monogram">DB</div>

              <div className="visual-card-line" />

              {t.profileAreas.map((area) => (
                <p key={area}>{area}</p>
              ))}

              <span className="visual-card-footer">
                {t.profileFooter}
              </span>
            </div>

            <div className="floating-tag tag-one">
              <BriefcaseBusiness size={17} />
              <span>{t.experienceTag}</span>
            </div>

            <div className="floating-tag tag-two">
              <Code2 size={17} />
              <span>{t.technologyTag}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="expertise section" id="expertise">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                {t.expertiseEyebrow}
              </p>
              <h2>{t.expertiseTitle}</h2>
            </div>

            <p className="section-description">
              {t.expertiseDescription}
            </p>
          </div>

          <div className="expertise-grid">
            {t.areas.map((area, index) => {
              const Icon = icons[index];

              return (
                <article
                  className="expertise-card"
                  key={area.number}
                >
                  <div className="card-top">
                    <span className="card-number">
                      {area.number}
                    </span>
                    <Icon size={23} />
                  </div>

                  <h3>{area.title}</h3>
                  <p>{area.description}</p>

                  <div className="tag-list">
                    {area.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="journey section">
        <div className="container journey-grid">
          <div>
            <p className="eyebrow">
              {t.approachEyebrow}
            </p>
            <h2>{t.approachTitle}</h2>
            <p className="journey-description">
              {t.approachDescription}
            </p>
          </div>

          <div className="stats-grid">
            {t.stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <span>{stat.label}</span>
                <strong>{stat.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section section">
        <div className="container contact-content">
          <p className="eyebrow">
            {t.contactEyebrow}
          </p>

          <h2>{t.contactTitle}</h2>

          <p>{t.contactDescription}</p>

          <Link
            href={`/${locale}/contato`}
            className="button button-primary"
          >
            {t.contactButton}
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      <Footer locale={locale} />
    </main>
  );
}

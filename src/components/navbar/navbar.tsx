"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { items } from "@/src/data/itemsNavbar";
import type { Locale } from "@/src/i18n/routing";

export function Navbar({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const t = useTranslations("Editorial");

  function selectLink(href: string) {
    if (!open) return;
    setOpen(false);
    const destination = document.getElementById(href.slice(1));
    (destination ?? menuButton.current)?.focus({ preventScroll: true });
  }

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        setOpen(false);
        menuButton.current?.focus();
      }}
    >
      <a className="skip-link" href="#contenido">{t("skip")}</a>
      <nav className="editorial-container site-nav" aria-label={t("navigation")}>
        <a className="site-brand" href="#inicio" onClick={() => selectLink("#inicio")}>
          <span aria-hidden="true">JT</span> Jorge Teves
        </a>
        <button
          className="menu-toggle"
          type="button"
          ref={menuButton}
          aria-expanded={open}
          aria-controls="portfolio-navigation"
          onClick={() => setOpen(!open)}
        >
          {t("menu")} <span aria-hidden="true">{open ? "−" : "+"}</span>
        </button>
        <ul id="portfolio-navigation" className="nav-links" data-open={open}>
          {items.map(({ label, href }) => (
            <li key={href}>
              <a href={href} onClick={() => selectLink(href)}>{t(label)}</a>
            </li>
          ))}
          <li className="language-switch" aria-label={t("language")}>
            <Link href="/es" prefetch={false} lang="es" hrefLang="es" aria-label="Español" aria-current={locale === "es" ? "page" : undefined} onClick={() => setOpen(false)}>ES</Link>
            <Link href="/en" prefetch={false} lang="en" hrefLang="en" aria-label="English" aria-current={locale === "en" ? "page" : undefined} onClick={() => setOpen(false)}>EN</Link>
          </li>
        </ul>
      </nav>
      <noscript>
        <style>{".site-nav .menu-toggle{display:none}.site-nav .nav-links{display:flex;position:static;flex-wrap:wrap}"}</style>
      </noscript>
    </header>
  );
}

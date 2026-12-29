"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { GitBranch, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/src/components/theme-toggle";
import type { SiteMessages } from "@/src/i18n/messages";

type SiteHeaderProps = {
  messages: SiteMessages;
};

export function SiteHeader({ messages }: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/", label: messages.nav.home, active: pathname === "/" },
    { href: "/#download", label: messages.nav.download, active: false },
    {
      href: "/docs",
      label: messages.nav.docs,
      active: pathname === "/docs" || pathname.startsWith("/docs/"),
    },
    {
      href: "/docs/secbot",
      label: messages.nav.start,
      active: pathname === "/docs/secbot" || pathname.startsWith("/docs/secbot/"),
    },
    {
      href: "/docs/runtime",
      label: messages.nav.runtime,
      active: pathname === "/docs/runtime" || pathname.startsWith("/docs/runtime/"),
    },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-[var(--header-bg)] backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-14 items-center justify-between gap-4">
          <Link href="/" className="flex min-w-0 shrink items-center gap-2.5 no-underline">
            <Image
              src="/secbot-icon.png"
              alt=""
              aria-hidden="true"
              width={28}
              height={28}
              className="h-7 w-7 shrink-0 object-contain"
              priority
            />
            <span className="truncate text-[15px] font-semibold tracking-tight text-[var(--foreground)]">
              {messages.brand.name}
            </span>
          </Link>

          <nav className="site-desktop-nav items-center gap-1">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${item.active ? "nav-link-active" : ""}`.trim()}
              >
                {item.label}
              </Link>
            ))}
            <a
              className="nav-link inline-flex items-center gap-1.5"
              href="https://github.com/iammm0/secbot"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitBranch className="h-3.5 w-3.5" />
              {messages.nav.github}
            </a>
            <div className="ml-1">
              <ThemeToggle ariaLabel={messages.common.toggleTheme} showLabel label={messages.common.themeLabel} />
            </div>
          </nav>

          <button
            type="button"
            className="site-menu-button ui-button shrink-0 !min-h-8 !px-3 !py-1.5 !text-xs"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? messages.common.closeMenu : messages.common.openMenu}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span className="hidden min-[360px]:inline">
              {mobileOpen ? messages.common.closeMenu : messages.common.openMenu}
            </span>
          </button>
        </div>

        <nav
          className={`site-mobile-nav-panel mb-3 space-y-1 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-2.5 shadow-lg ${
            mobileOpen ? "block" : "hidden"
          }`}
        >
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`block rounded-xl px-3 py-2 text-sm no-underline ${
                item.active
                  ? "bg-[var(--surface-muted)] font-medium text-[var(--foreground)]"
                  : "text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-[var(--muted)] no-underline hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]"
            href="https://github.com/iammm0/secbot"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
          >
            <GitBranch className="h-4 w-4" />
            {messages.nav.github}
          </a>
          <div className="mt-2 flex items-center gap-2 border-t border-[var(--line)] pt-2.5">
            <ThemeToggle ariaLabel={messages.common.toggleTheme} showLabel label={messages.common.themeLabel} />
          </div>
        </nav>
      </div>
    </header>
  );
}

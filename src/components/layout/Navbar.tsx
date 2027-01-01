"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { FileTab } from "@/components/ui/FileTab";
import { navItems, siteCopy } from "@/lib/copy";

function isSelected(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-paper)]">
      <div className="flex h-[var(--navbar-height)] items-stretch">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 border-r border-[var(--color-border)] bg-[var(--color-surface)] px-3 md:w-[246px] md:px-4"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/logo-face-navbar.svg"
            alt=""
            width={28}
            height={34}
            className="hidden h-[34px] w-7 md:block"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/logo-face-mobile-navbar.svg"
            alt=""
            width={28}
            height={34}
            className="h-[34px] w-7 md:hidden"
          />
          <span className="text-[15px] font-medium text-[var(--color-ink)] md:text-[16px]">
            {siteCopy.name}
          </span>
        </Link>

        <nav aria-label={siteCopy.navLabel} className="hidden min-w-0 flex-1 md:flex">
          {navItems.map((item) => (
            <FileTab
              key={item.href}
              href={item.href}
              label={item.label}
              selected={isSelected(pathname, item.href)}
            />
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center px-2 md:px-4">
          <Button
            href="/contact"
            className="h-10 px-2 text-[12px] sm:px-2.5 sm:text-[13px] md:h-11 md:px-3 md:text-[14px]"
          >
            {siteCopy.workWithMe}
          </Button>
        </div>
      </div>

      <nav
        aria-label={siteCopy.navLabel}
        className="flex overflow-x-auto border-t border-[var(--color-border)] md:hidden"
      >
        {navItems.map((item) => (
          <FileTab
            key={item.href}
            href={item.href}
            label={item.label}
            selected={isSelected(pathname, item.href)}
          />
        ))}
      </nav>
    </header>
  );
}

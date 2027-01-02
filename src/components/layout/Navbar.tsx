"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight } from "@/components/ui/Icon";
import { FileTab } from "@/components/ui/FileTab";
import { navItems, siteCopy } from "@/lib/copy";

function isSelected(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 bg-[var(--color-surface)] md:border-b md:border-[var(--color-border)] md:bg-[var(--color-paper)]">
      <div className="flex h-14 w-full items-stretch border-b border-[var(--color-border)] bg-[var(--color-surface)] md:h-[68px] md:border-b-0 md:bg-transparent">
        <Link
          href="/"
          className="flex min-w-0 shrink-0 items-center justify-center gap-2.5 bg-[var(--color-surface)] px-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-focus)] md:h-[68px] md:w-[246px] md:border-r md:border-[var(--color-border)] md:px-4"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/logo-face-navbar.svg"
            alt=""
            width={28}
            height={34}
            className="hidden h-[34px] w-7 shrink-0 md:block"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/logo-face-mobile-navbar.svg"
            alt=""
            width={28}
            height={34}
            className="h-8 w-7 shrink-0 md:hidden"
          />
          <span className="truncate text-[15px] font-semibold leading-5 text-[var(--color-ink)] md:text-[16px] md:leading-[22px]">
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

        <div className="ml-auto flex shrink-0 items-center px-3 md:border-l md:border-[var(--color-border)] md:px-4">
          <Button href="/contact" className="h-10 px-3 text-[13px] md:h-10 md:px-3 md:text-[14px]">
            {siteCopy.workWithMe}
            <ArrowUpRight />
          </Button>
        </div>
      </div>

      <nav
        aria-label={siteCopy.navLabel}
        className="grid grid-cols-5 border-b border-[var(--color-border)] bg-[var(--color-paper)] md:hidden"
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

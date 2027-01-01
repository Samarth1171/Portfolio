"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore, type ReactNode } from "react";
import { Navbar } from "./Navbar";
import { siteCopy } from "@/lib/copy";
import { getIntroServerSnapshot, isIntroDismissed, subscribeIntro } from "@/lib/intro";

export function SiteShell({
  children,
  footer,
}: {
  children: ReactNode;
  footer: ReactNode;
}) {
  const pathname = usePathname();
  const introDismissed = useSyncExternalStore(
    subscribeIntro,
    isIntroDismissed,
    getIntroServerSnapshot,
  );
  const hideNav = pathname === "/" && !introDismissed;

  return (
    <>
      <a className="skip-link" href="#content">
        {siteCopy.skip}
      </a>
      {hideNav ? null : <Navbar />}
      <div id="content">{children}</div>
      {hideNav ? null : footer}
    </>
  );
}

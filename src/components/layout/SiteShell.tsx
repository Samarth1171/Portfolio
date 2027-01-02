"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore, type ReactNode } from "react";
import { CustomCursor } from "./CustomCursor";
import { Navbar } from "./Navbar";
import { PublicTools } from "./PublicTools";
import { TextSelection } from "./TextSelection";
import { ToolbarClearance } from "./ToolbarClearance";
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
  const publicPath =
    pathname === "/" ||
    pathname.startsWith("/works") ||
    pathname.startsWith("/playground") ||
    pathname.startsWith("/about") ||
    pathname.startsWith("/contact") ||
    pathname.startsWith("/blog") ||
    pathname.startsWith("/design-system");
  const hideNav = !publicPath || (pathname === "/" && !introDismissed);
  const showFooter = pathname === "/" && introDismissed;

  return (
    <>
      <a className="skip-link" href="#content">
        {siteCopy.skip}
      </a>
      {hideNav ? null : <Navbar />}
      <div id="content">{children}</div>
      {showFooter ? footer : null}
      {hideNav || pathname === "/" || pathname.startsWith("/contact") ? null : <PublicTools />}
      {hideNav || pathname.startsWith("/contact") ? null : <ToolbarClearance />}
      {hideNav ? null : <CustomCursor />}
      {hideNav ? null : <TextSelection />}
    </>
  );
}

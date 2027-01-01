"use client";

import { useState } from "react";
import { ArrowUpRight } from "@/components/ui/Icon";

const ALLOWED_HOSTS = new Set(["www.behance.net", "behance.net"]);

export function BehanceEmbed({
  title,
  url,
}: {
  title: string;
  url?: string;
}) {
  const [failed, setFailed] = useState(false);
  const safeUrl = approvedBehanceUrl(url);

  if (!safeUrl || failed) {
    return (
      <div className="rounded-[16px] border border-[var(--color-border)] bg-[var(--color-paper)] p-6">
        <div className="flex h-48 items-center justify-center text-[14px] text-[var(--color-muted-text)]">
          [TODO: cover image and caption]
        </div>
        <p className="mt-4 text-[14px]">
          This project couldn’t load here. You can still see it on Behance.
        </p>
        {safeUrl ? (
          <a
            href={safeUrl}
            className="mt-3 inline-flex h-11 items-center rounded-[10px] border border-[var(--color-border)] px-3 text-[14px] font-medium"
            target="_blank"
            rel="noreferrer"
          >
            View on Behance
            <ArrowUpRight />
          </a>
        ) : (
          <p className="mt-3 text-[13px] text-[var(--color-muted-text)]">
            [TODO: official Behance embed URL]
          </p>
        )}
      </div>
    );
  }

  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-[13px] text-[var(--color-muted-text)]">From Behance</p>
        <a
          href={safeUrl}
          className="inline-flex h-11 items-center rounded-[10px] border border-[var(--color-border)] px-3 text-[14px] font-medium"
          target="_blank"
          rel="noreferrer"
        >
          View on Behance
          <ArrowUpRight />
        </a>
      </div>
      <iframe
        title={`${title} on Behance`}
        src={safeUrl}
        className="h-[480px] w-full rounded-[12px] border border-[var(--color-border)]"
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

function approvedBehanceUrl(url?: string) {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:" || !ALLOWED_HOSTS.has(parsed.hostname)) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

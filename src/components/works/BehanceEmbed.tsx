"use client";

import { useState } from "react";
import { ArrowUpRight } from "@/components/ui/Icon";

const ALLOWED_HOSTS = new Set(["www.behance.net", "behance.net"]);

export function BehanceEmbed({
  title,
  url,
  embedUrl,
  coverSrc,
}: {
  title: string;
  url?: string;
  embedUrl?: string;
  coverSrc?: string;
}) {
  const [failed, setFailed] = useState(false);
  const galleryUrl = approvedBehanceUrl(url);
  const frameUrl = approvedEmbedUrl(embedUrl) ?? approvedEmbedUrl(url);

  if (!frameUrl || failed) {
    return (
      <div className="overflow-hidden rounded-[13px] border border-[var(--color-border)] bg-white">
        <div className="flex h-12 items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-paper)] px-4">
          <p className="text-[14px] font-medium">Behance · Embedded project</p>
          {galleryUrl ? (
            <a
              href={galleryUrl}
              className="text-[14px] font-medium text-[var(--color-muted-text)]"
              target="_blank"
              rel="noreferrer"
            >
              Open original ↗
            </a>
          ) : null}
        </div>
        <div className="p-5">
          {coverSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={coverSrc}
              alt=""
              className="mx-auto max-h-[420px] w-full object-contain"
            />
          ) : (
            <div className="flex h-48 items-center justify-center text-[14px] text-[var(--color-muted-text)]">
              Behance project content loads here
            </div>
          )}
          <p className="mt-4 text-[14px] text-[var(--color-muted-text)]">
            This project couldn’t load here. You can still see it on Behance.
          </p>
          {galleryUrl ? (
            <a
              href={galleryUrl}
              className="mt-3 inline-flex h-11 items-center gap-1 rounded-[10px] border border-[var(--color-border)] px-3 text-[14px] font-medium"
              target="_blank"
              rel="noreferrer"
            >
              View on Behance
              <ArrowUpRight />
            </a>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[13px] border border-[var(--color-border)] bg-white">
      <div className="flex h-12 items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-paper)] px-4">
        <p className="text-[14px] font-medium">Behance · Embedded project</p>
        {galleryUrl ? (
          <a
            href={galleryUrl}
            className="text-[14px] font-medium text-[var(--color-muted-text)]"
            target="_blank"
            rel="noreferrer"
          >
            Open original ↗
          </a>
        ) : null}
      </div>
      <iframe
        title={`${title} on Behance`}
        src={frameUrl}
        className="h-[min(80vh,860px)] w-full border-0 bg-white"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        onError={() => setFailed(true)}
      />
      <div className="border-t border-[var(--color-border)] p-5">
        {coverSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={coverSrc}
            alt=""
            className="mx-auto max-h-[280px] w-full object-contain"
          />
        ) : null}
        <p className="mt-4 text-[14px] text-[var(--color-muted-text)]">
          If the embed does not load, you can still open the project on Behance.
        </p>
        {galleryUrl ? (
          <a
            href={galleryUrl}
            className="mt-3 inline-flex h-11 items-center gap-1 rounded-[10px] border border-[var(--color-border)] px-3 text-[14px] font-medium"
            target="_blank"
            rel="noreferrer"
          >
            View on Behance
            <ArrowUpRight />
          </a>
        ) : null}
      </div>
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

function approvedEmbedUrl(url?: string) {
  const safe = approvedBehanceUrl(url);
  if (!safe) return null;
  const parsed = new URL(safe);
  if (!parsed.pathname.startsWith("/embed/project/")) return null;
  return parsed.toString();
}

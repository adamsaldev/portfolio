import type { ReactNode } from "react";
import Image from "next/image";
import { publicFileExists } from "@/lib/site";
import type { LinkItem } from "@/data/portfolio";
import { GitHubMark } from "@/components/GitHubMark";

/** LinkedIn's mark, monochrome (inherits the text color). */
export function LinkedInMark({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`shrink-0 ${className}`} fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

/** An envelope, drawn in the text color. */
export function MailIcon({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={`shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="m3.5 6.5 7.2 5.6a2.2 2.2 0 0 0 2.6 0l7.2-5.6" />
    </svg>
  );
}

/** A plain document, for the resume. */
export function FileIcon({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={`shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8z" />
      <path d="M14 2.5V8h5.5M8.5 13h7M8.5 17h5" />
    </svg>
  );
}

/**
 * A site's own favicon, for a link that goes there: /public/logos/<name>.svg
 * or .png, where <name> is the hostname without "www." and the TLD
 * (daisroom.com → daisroom). Nothing if there's no such file.
 */
export function SiteIcon({ url, className = "size-3.5" }: { url: string; className?: string }) {
  let name: string;
  try {
    name = new URL(url).hostname.replace(/^www\./, "").split(".")[0];
  } catch {
    return null;
  }
  const src = [`/logos/${name}.svg`, `/logos/${name}.png`].find((p) => publicFileExists(p));
  if (!src) return null;
  return <Image src={src} alt="" width={32} height={32} unoptimized className={`shrink-0 rounded-[22%] ${className}`} />;
}

/** The icon for a profile link, by where it goes. */
export function linkIcon(link: LinkItem, className?: string): ReactNode {
  if (link.href.startsWith("mailto:")) return <MailIcon className={className} />;
  if (link.href.includes("github.com")) return <GitHubMark className={className} />;
  if (link.href.includes("linkedin.com")) return <LinkedInMark className={className} />;
  if (link.label === "Resume") return <FileIcon className={className} />;
  if (/^https?:/.test(link.href)) return <SiteIcon url={link.href} className={className} />;
  return null;
}

"use client";

import { track } from "@vercel/analytics";
import Link from "next/link";
import type { ComponentProps } from "react";

export type TrackedEvent =
  | "download_cv"
  | "email"
  | "linkedin"
  | "github"
  | "app_store"
  | "demo_video"
  | "open_case_study"
  | "certificate";

type TrackedLinkProps = ComponentProps<"a"> & {
  href: string;
  event: TrackedEvent;
  label?: string;
};

// PDFs and videos are files, not routes, so they skip client-side navigation.
const isExternal = (href: string) => /^(https?:|mailto:)/.test(href) || /\.(pdf|mp4)$/.test(href);

export const TrackedLink = ({ event, label, href, onClick, ...props }: TrackedLinkProps) => {
  const handleClick: TrackedLinkProps["onClick"] = (clickEvent) => {
    track(event, label ? { label } : undefined);
    onClick?.(clickEvent);
  };

  if (isExternal(href)) {
    const opensNewTab = href.startsWith("http");
    return (
      <a
        href={href}
        onClick={handleClick}
        {...(opensNewTab && { target: "_blank", rel: "noreferrer" })}
        {...props}
      />
    );
  }

  return <Link href={href} onClick={handleClick} {...props} />;
};

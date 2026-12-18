import type { MDXComponents } from "mdx/types";
import type { ReactNode } from "react";
import { Children, isValidElement } from "react";
import { Decision, Figure, Flow, ImageGallery, Todo, Video, YouTube, slugify } from "@/components/case-study/case-study";

const textOf = (node: ReactNode): string =>
  Children.toArray(node)
    .map((child) => {
      if (typeof child === "string" || typeof child === "number") return String(child);
      if (isValidElement<{ children?: ReactNode }>(child)) return textOf(child.props.children);
      return "";
    })
    .join("");

const components: MDXComponents = {
  h2: ({ children }) => (
    <h2 id={slugify(textOf(children))} className="mt-16 mb-4 text-2xl font-semibold tracking-tight first:mt-0">
      {children}
    </h2>
  ),
  h3: ({ children }) => <h3 className="mt-8 mb-3 text-lg font-semibold">{children}</h3>,
  p: ({ children }) => <p className="my-4 leading-relaxed">{children}</p>,
  ul: ({ children }) => <ul className="my-4 list-disc space-y-2 pl-5 marker:text-muted">{children}</ul>,
  ol: ({ children }) => <ol className="my-4 list-decimal space-y-2 pl-5 marker:text-muted">{children}</ol>,
  a: ({ children, href }) => (
    <a href={href} className="text-accent underline underline-offset-4">
      {children}
    </a>
  ),
  blockquote: ({ children }) => (
    <blockquote className="my-6 border-l-2 border-accent pl-5 font-serif text-xl text-ink italic">{children}</blockquote>
  ),
  // Tables scroll inside their own box so the page never scrolls sideways.
  table: ({ children }) => (
    <div className="my-6 overflow-x-auto rounded-xl border border-line" tabIndex={0} role="region" aria-label="Table">
      <table className="w-full text-left text-sm">{children}</table>
    </div>
  ),
  th: ({ children }) => <th className="border-b border-line bg-surface px-4 py-2 font-medium">{children}</th>,
  td: ({ children }) => <td className="border-b border-line px-4 py-2 align-top">{children}</td>,
  strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
  code: ({ children }) => <code className="rounded bg-ink/6 px-1.5 py-0.5 font-mono text-[0.9em]">{children}</code>,
  Decision,
  Figure,
  Flow,
  ImageGallery,
  Todo,
  Video,
  YouTube,
};

export function useMDXComponents(): MDXComponents {
  return components;
}

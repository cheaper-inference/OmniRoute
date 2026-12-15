"use client";

// src/app/(dashboard)/dashboard/playground/components/MarkdownMessage.tsx
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@omniroute/ui-kit/table";
import { useTranslations } from "next-intl";
import React from "react";
import { inlineMath, copySelection } from "./RenderedText";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Components } from "react-markdown";

interface MarkdownMessageProps {
  content: string;
  className?: string;
}

/**
 * MarkdownMessage — renders markdown safely in the Playground chat.
 *
 * Security notes:
 * - react-markdown does NOT render raw HTML by default, so <script> and other
 *   dangerous tags appear as literal text — no XSS possible via markdown content.
 * - Code blocks are rendered as <pre><code> (no syntax highlighter — react-syntax-highlighter
 *   is not installed; install it if needed in a future iteration).
 * - remark-gfm enables tables, strikethrough, task lists (GFM extensions).
 */

const components: Components = {
  // Code blocks and inline code — rendered as <pre><code> without syntax highlighting
  code({ className: codeClassName, children, ...props }) {
    // Extract language from className (e.g., "language-js" → "js")
    const match = /language-(\w+)/.exec(codeClassName ?? "");
    const language = match ? match[1] : undefined;
    const isBlock = codeClassName != null;

    if (isBlock) {
      return (
        <pre
          className="overflow-x-auto rounded bg-surface-2 p-3 text-sm text-text-muted my-2"
          data-language={language}
        >
          <code className={codeClassName ?? ""} {...props}>
            {children}
          </code>
        </pre>
      );
    }

    // Inline code
    return (
      <code
        className="rounded bg-bg-subtle px-1 py-0.5 text-sm font-mono text-text-muted"
        {...props}
      >
        {children}
      </code>
    );
  },

  // Tables (GFM) — kit Table primitives
  thead({ children }) {
    return <TableHeader>{children}</TableHeader>;
  },
  tbody({ children }) {
    return <TableBody>{children}</TableBody>;
  },
  tr({ children }) {
    return <TableRow>{children}</TableRow>;
  },
  th({ children }) {
    return <TableHead>{children}</TableHead>;
  },
  td({ children }) {
    return <TableCell>{children}</TableCell>;
  },

  // Links — open in new tab with rel noopener for security
  a({ href, children }) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-info underline hover:no-underline"
      >
        {children}
      </a>
    );
  },

  // Lists
  ul({ children }) {
    return <ul className="list-disc list-inside my-1 space-y-0.5">{children}</ul>;
  },
  ol({ children, start }) {
    return (
      <ol start={start} className="list-decimal list-inside my-1 space-y-0.5">
        {children}
      </ol>
    );
  },
  li({ children }) {
    return <li className="leading-relaxed">{inlineMath(children)}</li>;
  },

  // Paragraphs
  p({ children }) {
    return <p className="my-1 leading-relaxed">{inlineMath(children)}</p>;
  },

  // Headings
  h1({ children }) {
    return <h1 className="text-2xl my-2">{children}</h1>;
  },
  h2({ children }) {
    return <h2 className="text-xl my-2">{children}</h2>;
  },
  h3({ children }) {
    return <h3 className="text-lg my-1.5">{children}</h3>;
  },
  h4({ children }) {
    return <h4 className="text-base my-1">{children}</h4>;
  },

  // Blockquotes
  blockquote({ children }) {
    return (
      <blockquote className="border-l-4 border-border pl-3 italic text-text-muted my-2">
        {children}
      </blockquote>
    );
  },

  // Horizontal rule
  hr() {
    return <hr className="my-3 border-border" />;
  },

  // Strong / emphasis
  strong({ children }) {
    return <strong className="font-semibold">{children}</strong>;
  },
  em({ children }) {
    return <em className="italic">{children}</em>;
  },
};

const MarkdownMessage = React.memo(function MarkdownMessage({
  content,
  className,
}: MarkdownMessageProps) {
  const t = useTranslations("common");
  const tableLabel = t("table");
  // Keep each table mounted as new text arrives so its scroll position survives.
  const renderers = React.useMemo<Components>(
    () => ({
      ...components,
      table({ children }) {
        return (
          <Table
            containerClassName="my-2"
            className="text-sm"
            persistentScrollbars={false}
            scrollLabel={tableLabel}
          >
            {children}
          </Table>
        );
      },
    }),
    [tableLabel]
  );
  return (
    // break-words: long unspaced runs (raw JSON, ids, tokens) have no natural
    // wrap point, so without it they overflow their container instead of
    // wrapping — invisible in a wide full-page layout, glaring in a narrower
    // one (e.g. the conversation tree modal).
    <div onCopy={copySelection} dir="auto" className={`break-words ${className ?? ""}`}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={renderers}>
        {content}
      </ReactMarkdown>
    </div>
  );
});

export default MarkdownMessage;

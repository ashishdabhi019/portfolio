import React, { useState } from "react";
import { Check, Copy } from "lucide-react";

const KEYWORDS = new Set([
  "async", "await", "break", "case", "catch", "class", "const", "continue",
  "def", "default", "delete", "elif", "else", "export", "extends", "false",
  "finally", "for", "from", "function", "if", "import", "in", "interface",
  "lambda", "let", "new", "null", "None", "pass", "return", "self", "switch",
  "throw", "true", "True", "False", "try", "type", "typeof", "undefined",
  "var", "while", "with", "yield", "SELECT", "FROM", "WHERE", "INSERT",
  "UPDATE", "CREATE", "TABLE", "JOIN", "GROUP", "BY", "ORDER",
]);

function highlightCodeLine(line: string): React.ReactNode[] {
  // Lightweight safe tokenizer for keywords, strings, numbers, and single-line comments
  const commentMatch = line.match(/^(\s*)((?:\/\/|#).*)$/);
  if (commentMatch) {
    return [
      commentMatch[1],
      <span key="c" className="greo-tok-comment">
        {commentMatch[2]}
      </span>,
    ];
  }

  const tokenRegex =
    /("(?:\\.|[^"])*"|'(?:\\.|[^'])*'|`(?:\\.|[^`])*`|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let k = 0;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index));
    }
    const tok = match[0];
    if (tok.startsWith('"') || tok.startsWith("'") || tok.startsWith("`")) {
      parts.push(
        <span key={k++} className="greo-tok-string">
          {tok}
        </span>,
      );
    } else if (/^\d/.test(tok)) {
      parts.push(
        <span key={k++} className="greo-tok-number">
          {tok}
        </span>,
      );
    } else if (KEYWORDS.has(tok)) {
      parts.push(
        <span key={k++} className="greo-tok-keyword">
          {tok}
        </span>,
      );
    } else {
      parts.push(tok);
    }
    lastIndex = match.index + tok.length;
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }
  return parts;
}

const CodeBlock = ({
  lang,
  code,
  trailingCursor,
}: {
  lang: string;
  code: string;
  trailingCursor?: React.ReactNode;
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored
    }
  };

  const lines = code.split("\n");

  return (
    <div className="greo-code-block">
      <div className="greo-code-header">
        <span className="greo-code-lang">{lang || "code"}</span>
        <button
          type="button"
          className="greo-code-copy"
          onClick={() => void handleCopy()}
          aria-label="Copy code block"
          data-cursor="disable"
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <pre className="greo-code-pre">
        <code>
          {lines.map((line, i) => (
            <React.Fragment key={i}>
              {highlightCodeLine(line)}
              {i < lines.length - 1 ? "\n" : null}
            </React.Fragment>
          ))}
          {trailingCursor}
        </code>
      </pre>
    </div>
  );
};

function renderInline(text: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  // Matches links, bold, italic, strikethrough, inline code cleanly without HTML injection
  const pattern =
    /(\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]+)\)|`([^`]+)`|\*\*([^*]+)\*\*|\*([^*]+)\*|~~([^~]+)~~)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let idx = 0;

  while ((m = pattern.exec(text)) !== null) {
    if (m.index > last) {
      nodes.push(text.slice(last, m.index));
    }
    if (m[2] && m[3]) {
      nodes.push(
        <a
          key={idx++}
          href={m[3]}
          target="_blank"
          rel="noopener noreferrer"
          className="greo-md-link"
        >
          {m[2]}
        </a>,
      );
    } else if (m[4]) {
      nodes.push(
        <code key={idx++} className="greo-md-inline-code">
          {m[4]}
        </code>,
      );
    } else if (m[5]) {
      nodes.push(<strong key={idx++}>{renderInline(m[5])}</strong>);
    } else if (m[6]) {
      nodes.push(<em key={idx++}>{renderInline(m[6])}</em>);
    } else if (m[7]) {
      nodes.push(<del key={idx++}>{renderInline(m[7])}</del>);
    }
    last = m.index + m[0].length;
  }

  if (last < text.length) {
    nodes.push(text.slice(last));
  }
  return nodes;
}

function isTableSeparator(line: string): boolean {
  return /^\s*\|?(?:\s*:?-{2,}:?\s*\|)+\s*:?-{2,}:?\s*\|?\s*$/.test(line);
}

function splitTableRow(line: string): string[] {
  const trimmed = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  return trimmed.split("|").map((c) => c.trim());
}

type BlockItem =
  | { kind: "hr"; key: string }
  | { kind: "heading"; key: string; level: number; text: string }
  | { kind: "table"; key: string; headers: string[]; rows: string[][] }
  | { kind: "quote"; key: string; text: string }
  | { kind: "ul"; key: string; items: string[] }
  | { kind: "ol"; key: string; startNum: number; items: string[] }
  | { kind: "p"; key: string; text: string };

function renderMarkdownBlocks(
  segment: string,
  keyPrefix: string,
  trailingCursor: React.ReactNode | null,
): React.ReactNode[] {
  const lines = segment.split("\n");
  const blocks: BlockItem[] = [];
  let i = 0;
  let blockKey = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,})$/.test(trimmed)) {
      blocks.push({ kind: "hr", key: `${keyPrefix}-${blockKey++}` });
      i++;
      continue;
    }

    // Heading (# .. ####)
    const headingMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      blocks.push({
        kind: "heading",
        key: `${keyPrefix}-${blockKey++}`,
        level: headingMatch[1].length,
        text: headingMatch[2],
      });
      i++;
      continue;
    }

    // GFM Table
    if (
      line.includes("|") &&
      i + 1 < lines.length &&
      isTableSeparator(lines[i + 1])
    ) {
      const headers = splitTableRow(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].includes("|") && lines[i].trim()) {
        rows.push(splitTableRow(lines[i]));
        i++;
      }
      blocks.push({
        kind: "table",
        key: `${keyPrefix}-${blockKey++}`,
        headers,
        rows,
      });
      continue;
    }

    // Blockquote
    if (trimmed.startsWith(">")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      blocks.push({
        kind: "quote",
        key: `${keyPrefix}-${blockKey++}`,
        text: quoteLines.join(" "),
      });
      continue;
    }

    // Unordered list
    if (/^\s*[-*•]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*•]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*•]\s+/, ""));
        i++;
      }
      blocks.push({
        kind: "ul",
        key: `${keyPrefix}-${blockKey++}`,
        items,
      });
      continue;
    }

    // Ordered list (continues cleanly even when LLMs leave blank lines between numbered items)
    const firstOrdered = line.match(/^\s*(\d+)\.\s+(.*)$/);
    if (firstOrdered) {
      const startNum = Math.max(1, Number.parseInt(firstOrdered[1], 10) || 1);
      const items: string[] = [firstOrdered[2]];
      i++;
      while (i < lines.length) {
        if (/^\s*\d+\.\s+/.test(lines[i])) {
          items.push(lines[i].replace(/^\s*\d+\.\s+/, ""));
          i++;
          continue;
        }
        // Look ahead across a single blank line if the ordered list continues
        if (!lines[i].trim() && i + 1 < lines.length && /^\s*\d+\.\s+/.test(lines[i + 1])) {
          i++;
          continue;
        }
        break;
      }
      blocks.push({
        kind: "ol",
        key: `${keyPrefix}-${blockKey++}`,
        startNum,
        items,
      });
      continue;
    }

    // Paragraph (gather consecutive non-block lines)
    const paraLines: string[] = [trimmed];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,4}\s+|>\s?|[-*•]\s+|\d+\.\s+|-{3,}|\*{3,})/.test(lines[i].trim()) &&
      !(lines[i].includes("|") && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    blocks.push({
      kind: "p",
      key: `${keyPrefix}-${blockKey++}`,
      text: paraLines.join(" "),
    });
  }

  return blocks.map((block, idx) => {
    const cursor = trailingCursor && idx === blocks.length - 1 ? trailingCursor : null;
    switch (block.kind) {
      case "hr":
        return (
          <React.Fragment key={block.key}>
            <hr className="greo-md-hr" />
            {cursor}
          </React.Fragment>
        );
      case "heading": {
        const Tag = (`h${Math.min(4, block.level)}` as "h1" | "h2" | "h3" | "h4");
        return (
          <Tag key={block.key} className={`greo-md-h greo-md-h${block.level}`}>
            {renderInline(block.text)}
            {cursor}
          </Tag>
        );
      }
      case "table":
        return (
          <React.Fragment key={block.key}>
            <div className="greo-md-table-wrap">
              <table className="greo-md-table">
                <thead>
                  <tr>
                    {block.headers.map((h, hi) => (
                      <th key={hi}>{renderInline(h)}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, ri) => (
                    <tr key={ri}>
                      {block.headers.map((_, ci) => (
                        <td key={ci}>{renderInline(row[ci] ?? "")}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {cursor}
          </React.Fragment>
        );
      case "quote":
        return (
          <blockquote key={block.key} className="greo-md-quote">
            {renderInline(block.text)}
            {cursor}
          </blockquote>
        );
      case "ul":
        return (
          <ul key={block.key} className="greo-md-list">
            {block.items.map((item, li) => (
              <li key={li}>
                {renderInline(item)}
                {li === block.items.length - 1 ? cursor : null}
              </li>
            ))}
          </ul>
        );
      case "ol":
        return (
          <ol
            key={block.key}
            start={block.startNum}
            className="greo-md-list greo-md-list--ordered"
          >
            {block.items.map((item, li) => (
              <li key={li}>
                {renderInline(item)}
                {li === block.items.length - 1 ? cursor : null}
              </li>
            ))}
          </ol>
        );
      case "p":
        return (
          <p key={block.key} className="greo-md-p">
            {renderInline(block.text)}
            {cursor}
          </p>
        );
    }
  });
}

export const GreoMarkdown: React.FC<{ content: string; isStreaming?: boolean }> = ({
  content,
  isStreaming = false,
}) => {
  type Segment =
    | { kind: "blocks"; text: string }
    | { kind: "code"; lang: string; code: string };

  // Split cleanly on fenced code blocks; also render partial open fence safely while streaming
  const segments: Segment[] = [];
  const fenceRegex = /```([a-zA-Z0-9_-]*)\n([\s\S]*?)(?:```|$)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = fenceRegex.exec(content)) !== null) {
    if (match.index > lastIndex) {
      const textBefore = content.slice(lastIndex, match.index);
      if (textBefore.trim()) {
        segments.push({ kind: "blocks", text: textBefore });
      }
    }
    segments.push({
      kind: "code",
      lang: match[1] || "",
      code: match[2].replace(/\n$/, ""),
    });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < content.length) {
    const tail = content.slice(lastIndex);
    if (tail.trim()) {
      segments.push({ kind: "blocks", text: tail });
    }
  }

  const cursorNode = isStreaming ? (
    <span className="greo-stream-cursor" aria-hidden="true" />
  ) : null;

  return (
    <div className="greo-markdown">
      {segments.map((seg, idx) => {
        const segmentCursor = idx === segments.length - 1 ? cursorNode : null;
        if (seg.kind === "code") {
          return (
            <CodeBlock
              key={`code-${idx}`}
              lang={seg.lang}
              code={seg.code}
              trailingCursor={segmentCursor}
            />
          );
        }
        return (
          <React.Fragment key={`blk-${idx}`}>
            {renderMarkdownBlocks(seg.text, `t-${idx}`, segmentCursor)}
          </React.Fragment>
        );
      })}
      {isStreaming && segments.length === 0 && cursorNode}
    </div>
  );
};

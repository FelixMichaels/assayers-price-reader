import type { ReactNode } from "react";

type Block =
  | { type: "p"; text: string }
  | { type: "scene" }
  | { type: "h"; level: number; text: string };

function parseBlocks(source: string): Block[] {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  let paragraph: string[] = [];

  const flush = () => {
    if (paragraph.length === 0) return;
    const text = paragraph.join(" ").replace(/\s+/g, " ").trim();
    paragraph = [];
    if (text) blocks.push({ type: "p", text });
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      flush();
      continue;
    }
    if (/^(?:---|\*\*\*|\*\s+\*\s+\*|-\s+-\s+-)$/.test(trimmed)) {
      flush();
      blocks.push({ type: "scene" });
      continue;
    }
    const heading = /^(#{1,3})\s+(.+)$/.exec(trimmed);
    if (heading) {
      flush();
      blocks.push({ type: "h", level: heading[1].length, text: heading[2].trim() });
      continue;
    }
    paragraph.push(trimmed);
  }

  flush();
  return blocks;
}

function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /\*\*([^*]+)\*\*|\*([^*]+)\*/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    if (match[1] != null) nodes.push(<strong key={key}>{match[1]}</strong>);
    else nodes.push(<em key={key}>{match[2]}</em>);
    key += 1;
    last = match.index + match[0].length;
  }

  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

export function Markdown({ source }: { source: string }) {
  const blocks = parseBlocks(source);
  return (
    <>
      {blocks.map((block, index) => {
        if (block.type === "scene") {
          return (
            <p className="scene" aria-hidden="true" key={index}>
              · · ·
            </p>
          );
        }
        if (block.type === "h") {
          const Tag = block.level >= 3 ? "h3" : "h2";
          return <Tag key={index}>{renderInline(block.text)}</Tag>;
        }
        return <p key={index}>{renderInline(block.text)}</p>;
      })}
    </>
  );
}

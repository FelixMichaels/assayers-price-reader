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

// Display only: the Markdown files keep their straight quotes.
function smartQuotes(text: string): string {
  return text
    .replace(/(^|[\s(\[{\u2013\u2014])"/g, "$1\u201C")
    .replace(/"/g, "\u201D")
    .replace(/(^|\s)'(?=(?:em|tis|twas|til|cause|bout|round)\b|\d)/gi, "$1\u2019")
    .replace(/(^|[\s(\[{\u201C\u2013\u2014])'/g, "$1\u2018")
    .replace(/'/g, "\u2019");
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

// The first word is read once, whole, by screen readers; the styled copy is hidden from them.
function OpeningParagraph({ text }: { text: string }) {
  const opening = /^([\u201C\u2018]?)([A-Za-z])([^\s*]*)/.exec(text);
  if (!opening) return <p className="opening">{renderInline(text)}</p>;

  const [word, quote, letter, rest] = opening;
  const length = text.length >= 160 ? "opening-long" : text.length >= 90 ? "opening-medium" : "opening-short";
  return (
    <p className={`opening ${length}`}>
      <span className="visually-hidden">{word}</span>
      <span aria-hidden="true">
        <span className="drop-cap">
          {quote ? <span className="drop-quote">{quote}</span> : null}
          {letter}
        </span>
        {rest}
      </span>
      {renderInline(text.slice(word.length))}
    </p>
  );
}

export function Markdown({ source }: { source: string }) {
  const blocks = parseBlocks(source);
  let openingDone = false;

  return (
    <>
      {blocks.map((block, index) => {
        if (block.type === "scene") {
          return <hr className="scene-break" key={index} />;
        }
        if (block.type === "h") {
          const Tag = block.level >= 3 ? "h3" : "h2";
          return <Tag key={index}>{renderInline(smartQuotes(block.text))}</Tag>;
        }
        const text = smartQuotes(block.text);
        if (!openingDone) {
          openingDone = true;
          return <OpeningParagraph text={text} key={index} />;
        }
        const previous = blocks[index - 1];
        const className = previous && previous.type !== "p" ? "after-break" : undefined;
        return (
          <p className={className} key={index}>
            {renderInline(text)}
          </p>
        );
      })}
    </>
  );
}

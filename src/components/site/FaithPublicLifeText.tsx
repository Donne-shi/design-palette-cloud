import { useEffect, useState } from "react";

type Props = { articleNumber: number };

const articleTitles = [
  "1. Is Politics Driving Gen Z Away from Church?",
  "2. Lord Biggar: Rise of Christian Nationalism May Reflect 'Spiritual Hunger'",
  "3. July 4, 1776: The Founding of a Christian Nation?",
  "4. Where Have All the Christian World Leaders Gone?",
  "5. What Does Jesus Have to Do with Christian Nationalism?",
] as const;

function articleFromDocument(documentText: string, articleNumber: number) {
  const normalized = documentText.replace(/\r\n?|\u2028/g, "\n");
  const startMarker = articleTitles[articleNumber - 1];
  const nextMarker = articleTitles[articleNumber];
  if (!startMarker) return "";

  const start = normalized.indexOf(startMarker);
  if (start < 0) return "";
  const next = nextMarker ? normalized.indexOf(nextMarker, start + startMarker.length) : -1;
  return normalized.slice(start, next < 0 ? undefined : next).trim();
}

/** Renders the supplied Word document verbatim; it is intentionally text-only. */
export function FaithPublicLifeText({ articleNumber }: Props) {
  const [text, setText] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setText(null);
    fetch("/faith-public-life.txt")
      .then((response) => response.ok ? response.text() : "")
      .then((documentText) => {
        if (active) setText(articleFromDocument(documentText, articleNumber));
      })
      .catch(() => {
        if (active) setText("");
      });
    return () => { active = false; };
  }, [articleNumber]);

  if (text === null) return <p className="mt-6 text-sm text-foreground/60">Loading article…</p>;
  if (!text) return <p className="mt-6 text-sm text-destructive">The article text is temporarily unavailable.</p>;

  return (
    <div className="reading-copy mt-7 border-t border-border/70 pt-7 text-foreground/85">
      {text.split(/\n+/).map((paragraph, index) => {
        const value = paragraph.trim();
        if (!value) return null;
        const isSectionHeading = ["BridgeAway Introduction", "Key Points", "BridgeAway Perspective"].includes(value);
        const isTitle = value === articleTitles[articleNumber - 1];
        const isMetadata = /^(Original Title|Author|Source|Published):/.test(value);
        const isKeyPoint = /^\d+\. /.test(value);
        if (isSectionHeading) return <h4 key={index} className="serif text-xl mt-8 first:mt-0">{value}</h4>;
        if (isTitle) return <h4 key={index} className="serif text-2xl leading-snug first:mt-0">{value.replace(/^\d+\. /, "")}</h4>;
        if (isMetadata) return <p key={index} className="mt-2 text-sm text-foreground/65">{value}</p>;
        if (isKeyPoint) return <p key={index} className="mt-5 font-medium text-foreground">{value}</p>;
        return <p key={index} className="mt-4">{value}</p>;
      })}
    </div>
  );
}

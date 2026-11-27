import { useEffect, useState } from "react";

const speakerLabels = new Set([
  "Interviewer:",
  "Moderator:",
  "Father Francisco Carin, CMF:",
  "Professor Gianni Criveller:",
]);

function DocumentBody({ paragraphs }: { paragraphs: string[] }) {
  let currentSpeaker = "";

  return (
    <div className="space-y-4 text-sm md:text-base leading-relaxed text-foreground/85">
      {paragraphs.map((paragraph, index) => {
        if (index < 2) return null;
        if (paragraph === "Editor’s Note") {
          currentSpeaker = "";
          return <h3 key={index} className="serif text-2xl pt-4">{paragraph}</h3>;
        }
        if (/^[IVX]+\. /.test(paragraph)) {
          currentSpeaker = "";
          return <h3 key={index} className="serif text-2xl pt-8">{paragraph}</h3>;
        }
        if (speakerLabels.has(paragraph)) {
          currentSpeaker = paragraph;
          return (
            <p key={index} className="eyebrow pt-3 text-accent">
              {paragraph.replace(/:$/, "")}
            </p>
          );
        }
        if (/^Interview by:/.test(paragraph)) {
          currentSpeaker = "";
          return <p key={index} className="text-sm text-foreground/60 pt-2">{paragraph}</p>;
        }
        if (currentSpeaker === "Interviewer:" || currentSpeaker === "Moderator:") {
          return (
            <p key={index} className="border-l-2 border-border pl-4 text-foreground/75">
              {paragraph}
            </p>
          );
        }
        return <p key={index}>{paragraph}</p>;
      })}
    </div>
  );
}

export function BridgeConversationDocument({ path }: { path: string }) {
  const [paragraphs, setParagraphs] = useState<string[] | null>(null);

  useEffect(() => {
    let active = true;
    setParagraphs(null);
    fetch(path)
      .then((response) => response.ok ? response.text() : "")
      .then((text) => {
        if (active) setParagraphs(text.replace(/\r\n?|\u2028/g, "\n").split(/\n+/).map((p) => p.trim()).filter(Boolean));
      })
      .catch(() => {
        if (active) setParagraphs([]);
      });
    return () => { active = false; };
  }, [path]);

  if (paragraphs === null) return <p className="text-sm text-foreground/60">Loading interview…</p>;
  if (!paragraphs.length) return <p className="text-sm text-destructive">This interview is temporarily unavailable.</p>;

  return <DocumentBody paragraphs={paragraphs} />;
}

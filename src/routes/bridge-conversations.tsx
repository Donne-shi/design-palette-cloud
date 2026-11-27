import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown, Youtube, Facebook, Play } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Ornament } from "@/components/site/Brand";
import { conversations, type Conversation } from "@/lib/bridge-conversations";
import { BridgeConversationDocument } from "@/components/site/BridgeConversationDocument";
import { bridgeConversationDocuments, type BridgeConversationDocument as DocumentInterview } from "@/lib/bridge-conversation-documents";

export const Route = createFileRoute("/bridge-conversations")({
  head: () => ({
    meta: [
      { title: "Bridge Conversations · MBI Interview Series" },
      {
        name: "description",
        content:
          "MBI's signature interview series: conversations with Christian leaders, scholars, and practitioners exploring faith, peace, the Church, and public life.",
      },
      { property: "og:title", content: "Bridge Conversations · MBI Interview Series" },
      {
        property: "og:description",
        content:
          "Conversations with Christian leaders and scholars on faith, peace, the Church, and public life — building bridges across cultures and traditions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BridgeConversations,
});

function Disclosure({
  label,
  openLabel,
  children,
}: {
  label: string;
  openLabel?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-accent hover:underline"
      >
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
        {open ? openLabel ?? label : label}
      </button>
      {open && <div className="mt-8">{children}</div>}
    </div>
  );
}

function ConversationBlock({ c, index }: { c: Conversation; index: number }) {
  return (
    <article id={c.id} className="border-t border-border/70 pt-14 scroll-mt-24">
      <div className="grid gap-10 md:grid-cols-12 md:items-start">
        <div className="md:col-span-5">
          <div className="overflow-hidden bg-secondary/40">
            <img
              src={c.photo}
              alt={c.photoAlt}
              loading={index === 0 ? "eager" : "lazy"}
              className="w-full h-auto object-cover"
            />
          </div>
        </div>

        <div className="md:col-span-7">
          <p className="eyebrow text-accent">MBI Interview</p>
          <h2 className="serif text-3xl md:text-4xl leading-tight mt-3">{c.title}</h2>
          <p className="mt-3 text-base text-foreground/80">{c.subtitle}</p>
          <blockquote className="mt-6 serif italic text-lg text-foreground/85 border-l-2 border-accent/60 pl-4">
            &ldquo;{c.quote}&rdquo;
          </blockquote>

          <div className="mt-8">
            <Disclosure label="Read More" openLabel="Show Less">
              <div className="space-y-10">
                <div>
                  <p className="eyebrow mb-4">Interview Information</p>
                  <dl className="grid gap-6 sm:grid-cols-2">
                    {c.info.map((f) => (
                      <div key={f.label}>
                        <dt className="text-[11px] tracking-[0.2em] uppercase text-stone-warm">{f.label}</dt>
                        {f.value.map((v) => (
                          <dd key={v} className="text-sm text-foreground/85 mt-1">
                            {v}
                          </dd>
                        ))}
                      </div>
                    ))}
                  </dl>
                </div>

                <div>
                  <p className="eyebrow mb-4">Watch the Interview</p>
                  <div className="flex flex-wrap gap-3">
                    {c.watch.youtube && (
                      <a
                        href={c.watch.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-foreground/25 px-4 py-2 text-xs tracking-[0.18em] uppercase hover:border-accent hover:text-accent"
                      >
                        <Youtube className="h-4 w-4" /> YouTube
                      </a>
                    )}
                    {c.watch.facebook && (
                      <a
                        href={c.watch.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-foreground/25 px-4 py-2 text-xs tracking-[0.18em] uppercase hover:border-accent hover:text-accent"
                      >
                        <Facebook className="h-4 w-4" /> Facebook
                      </a>
                    )}
                  </div>
                </div>

                <div>
                  <p className="eyebrow mb-3">Editor&rsquo;s Note</p>
                  <div className="space-y-4 text-sm md:text-base leading-relaxed text-foreground/80">
                    {c.editorsNote.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="eyebrow mb-3">About the Guest</p>
                  <div className="space-y-4 text-sm md:text-base leading-relaxed text-foreground/80">
                    {c.aboutGuest.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </div>

                {c.overview && (
                  <div>
                    <p className="eyebrow mb-3">Interview Overview</p>
                    <div className="space-y-4 text-sm md:text-base leading-relaxed text-foreground/80">
                      {c.overview.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <p className="eyebrow mb-3">Interview Transcript</p>
                  <Disclosure label="Read Full Transcript" openLabel="Hide Transcript">
                    <div className="space-y-12">
                      {c.transcript.map((s) => (
                        <section key={s.part}>
                          <p className="text-[11px] tracking-[0.2em] uppercase text-stone-warm">{s.part}</p>
                          <h3 className="serif text-xl md:text-2xl mt-2">{s.title}</h3>
                          <p className="mt-4 text-sm leading-relaxed text-foreground/70 border-l-2 border-border pl-4">
                            <span className="block text-[11px] tracking-[0.2em] uppercase text-stone-warm mb-1">
                              Interviewer
                            </span>
                            {s.question}
                          </p>
                          <div className="mt-5 space-y-4 text-sm md:text-base leading-relaxed text-foreground/85">
                            {s.answer.map((b, i) => (
                              <p key={i}>{b.text}</p>
                            ))}
                          </div>
                        </section>
                      ))}
                    </div>
                  </Disclosure>
                </div>
              </div>
            </Disclosure>
          </div>
        </div>
      </div>
    </article>
  );
}

function DocumentConversationBlock({ item }: { item: DocumentInterview }) {
  return (
    <article id={item.id} className="border-t border-border/70 pt-14 scroll-mt-24">
      <div className="grid gap-10 md:grid-cols-12 md:items-start">
        <div className="md:col-span-5">
          <div className="overflow-hidden bg-secondary/40">
            <img src={item.photo} alt={item.photoAlt} loading="lazy" className="w-full h-auto object-cover" />
          </div>
        </div>

        <div className="md:col-span-7">
          <p className="eyebrow text-accent">MBI Interview</p>
          <h2 className="serif text-3xl md:text-4xl leading-tight mt-3">{item.title}</h2>
          <p className="mt-3 text-base text-foreground/80">{item.subtitle}</p>
          <p className="mt-6 text-base leading-relaxed text-foreground/80 border-l-2 border-accent/60 pl-4">
            {item.preview}
          </p>

          <div className="mt-8">
            <Disclosure label="Read More" openLabel="Show Less">
              <BridgeConversationDocument path={item.documentPath} />
            </Disclosure>
          </div>
        </div>
      </div>
    </article>
  );
}

function BridgeConversations() {
  return (
    <SiteShell>
      <section className="container-prose py-20 md:py-28">
        <p className="eyebrow mb-4 text-accent">Bridge Conversations</p>
        <h1 className="serif text-5xl md:text-6xl leading-tight max-w-3xl">Bridge Conversations</h1>
        <Ornament className="mt-8" />
        <p className="mt-6 max-w-3xl text-base md:text-lg text-foreground/80 leading-relaxed">
          Bridge Conversations is MBI&rsquo;s signature interview series. We feature conversations with Christian
          leaders, scholars, and practitioners from around the world, exploring faith, peace, the Church, and public
          life while building bridges across cultures and Christian traditions.
        </p>
      </section>

      <div className="container-prose space-y-20 pb-24">
        {bridgeConversationDocuments.map((item) => (
          <DocumentConversationBlock key={item.id} item={item} />
        ))}
        {conversations.map((c, i) => (
          <ConversationBlock key={c.id} c={c} index={i} />
        ))}
      </div>

      <section className="border-t border-border/70 bg-secondary/30">
        <div className="container-prose py-16">
          <p className="eyebrow mb-6">Related Bridge Conversations</p>
          <ul className="space-y-4">
            {bridgeConversationDocuments.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="group flex items-start gap-3">
                  <Play className="h-4 w-4 mt-1 text-accent shrink-0" />
                  <span className="serif text-lg text-foreground group-hover:text-accent transition-colors">
                    {item.title}
                    <span className="text-foreground/60"> — {item.subtitle.split(",")[0]}</span>
                  </span>
                </a>
              </li>
            ))}
            {conversations.map((c) => (
              <li key={c.id}>
                <a href={`#${c.id}`} className="group flex items-start gap-3">
                  <Play className="h-4 w-4 mt-1 text-accent shrink-0" />
                  <span className="serif text-lg text-foreground group-hover:text-accent transition-colors">
                    {c.title}
                    <span className="text-foreground/60"> — {c.subtitle}</span>
                  </span>
                </a>
              </li>
            ))}
            <li className="flex items-start gap-3 text-foreground/50">
              <Play className="h-4 w-4 mt-1 shrink-0" />
              <span className="serif text-lg">Faith &amp; Public Life (Coming Soon)</span>
            </li>
          </ul>

          <div className="mt-14 border-t border-border/70 pt-10">
            <p className="serif text-2xl text-foreground">Bridge Conversations</p>
            <p className="mt-2 text-base text-foreground/80">
              Building Bridges Across Cultures, Christian Traditions, and Contemporary Issues.
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              An original interview series by the Multicultural Bridge Initiative (MBI)
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

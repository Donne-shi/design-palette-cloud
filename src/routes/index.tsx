import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, ExternalLink, Globe2, Heart, MessageSquareQuote, Mic, Newspaper, Users } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { useLang } from "@/lib/i18n";
import { pickLocalized } from "@/lib/pickLocalized";
import { listPublishedEvents, listPublishedIssues, type PublicEvent } from "@/lib/content.functions";
import { latestNews } from "@/lib/news-content";
import hero from "@/assets/hero.jpg";
import theologyImg from "@/assets/theology.jpg";
import journalImg from "@/assets/journal.jpg";
import eventImg from "@/assets/event.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Multicultural Bridge Initiative · Building Bridges Across Cultures" },
      { name: "description", content: "Gospel-centered cross-cultural dialogue and public engagement — for families, churches and communities." },
      { property: "og:title", content: "Multicultural Bridge Initiative" },
      { property: "og:description", content: "Building bridges across cultures through the Gospel." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  loader: async () => {
    const [events, issues] = await Promise.all([
      listPublishedEvents(),
      listPublishedIssues(),
    ]);
    return {
      events: events.filter((e: PublicEvent) => !e.start_at || new Date(e.start_at) >= new Date()).slice(0, 3),
      latestIssue: issues[0] ?? null,
    };
  },
  errorComponent: ({ error }) => <div className="p-10 text-sm text-destructive">{error.message}</div>,
  notFoundComponent: () => <div className="p-10">Not found.</div>,
  component: Home,
});



function fmtDate(s: string | null | undefined) {
  if (!s) return "";
  try { return new Date(s).toISOString().slice(0, 10).replace(/-/g, "."); } catch { return ""; }
}

function Home() {
  const { t, lang } = useLang();
  const { events, latestIssue } = Route.useLoaderData();
  const newsItems = latestNews.slice(0, 4);

  return (
    <SiteShell>
      {/* HERO */}
      <section className="relative">
        <div className="absolute inset-0">
          <img src={hero} alt="" width={1920} height={1280} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
        </div>
        <div className="relative container-prose pt-28 pb-32 md:pt-40 md:pb-44">
          <p className="eyebrow mb-5 text-accent">Multicultural Bridge Initiative</p>
          <h1 className="serif text-5xl md:text-7xl lg:text-[5.5rem] leading-[0.98] text-foreground max-w-4xl">
            {t("让福音成为文化之间的桥梁。", "Building Bridges Across Cultures Through the Gospel.")}
          </h1>
          <p className="mt-8 max-w-xl text-base md:text-lg text-foreground/80 leading-relaxed">
            {t(
              "我们是一个致力于跨文化理解、健康神学讨论与公共议题参与的平台——为普通家庭、教会与社区服务。",
              "A platform for cross-cultural understanding, sound theological discussion, and public engagement — serving families, churches, and communities."
            )}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/news" className="bg-accent text-accent-foreground px-6 py-3 text-sm tracking-[0.18em] uppercase inline-flex items-center gap-2 hover:bg-accent/90">
              {t("阅读最新文章", "Latest essays")} <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/journal" className="border border-foreground/30 text-foreground px-6 py-3 text-sm tracking-[0.18em] uppercase hover:border-accent hover:text-accent">
              {t("订阅电子期刊", "Subscribe to journal")}
            </Link>
            <Link to="/events" className="px-6 py-3 text-sm tracking-[0.18em] uppercase text-foreground/70 hover:text-accent">
              {t("参与活动", "Upcoming events")} →
            </Link>
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="container-prose py-24 md:py-32">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <span className="rule mb-6" />
            <p className="eyebrow mb-4">{t("我们是谁", "Who we are")}</p>
            <h2 className="serif text-4xl md:text-5xl leading-tight">
              {t("在多元社会中，坚持真理、实践恩典、促进理解。", "Truth, grace, and understanding in a pluralistic society.")}
            </h2>
          </div>
          <div className="md:col-span-7 md:pl-10 md:border-l border-border">
            <p className="text-lg text-foreground/80 leading-relaxed">
              {t(
                "多元文化桥梁计划致力于推动跨文化理解、促进健康神学讨论、关注公共议题中的信仰声音、服务普通家庭与社区，并将福音与社会责任结合。",
                "MBI exists to advance cross-cultural understanding, foster healthy theological discussion, bring a faithful voice to public issues, serve everyday families and communities, and connect the Gospel with social responsibility."
              )}
            </p>
            <div className="mt-10 grid sm:grid-cols-2 gap-6">
              {[
                { icon: Globe2, zh: "跨文化交流", en: "Cross-cultural exchange" },
                { icon: BookOpen, zh: "神学反思", en: "Theological reflection" },
                { icon: Users, zh: "社区参与", en: "Community engagement" },
                { icon: Heart, zh: "公共见证", en: "Public witness" },
              ].map(({ icon: Icon, zh, en }) => (
                <div key={en} className="flex gap-4">
                  <Icon className="h-5 w-5 mt-1 text-accent shrink-0" />
                  <div>
                    <p className="serif text-lg">{t(zh, en)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* NEWS — curated latest */}
      <section className="bg-secondary/40 border-y border-border/70">
        <div className="container-prose py-24">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="eyebrow mb-3">News & Commentary</p>
              <h2 className="serif text-4xl md:text-5xl">{t("新闻与评论", "Voices on the day's issues")}</h2>
            </div>
            <Link to="/news" className="hidden sm:inline-flex text-sm uppercase tracking-widest text-accent items-center gap-1.5">
              {t("查看全部", "View all")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ul className="divide-y divide-border/70">
            {newsItems.map((n, i) => (
              <li key={i} className="py-7 first:pt-0">
                <a
                  href={n.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  {n.category && <p className="eyebrow text-foreground/60">{n.category}{n.source ? ` · ${n.source}` : ""}</p>}
                  <h3 className="serif text-2xl md:text-3xl mt-2 leading-snug group-hover:text-accent transition-colors">{n.title}</h3>
                  <p className="mt-3 text-[0.95rem] text-foreground/75 leading-relaxed line-clamp-2 max-w-3xl">{n.summary}</p>
                  {n.source && (
                    <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-accent">
                      <ExternalLink className="h-3.5 w-3.5" /> {n.source}
                    </p>
                  )}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-10 sm:hidden">
            <Link to="/news" className="inline-flex text-sm uppercase tracking-widest text-accent items-center gap-1.5">
              {t("查看全部", "View all")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>


      {/* THEOLOGY FORUM */}
      <section className="container-prose py-24 md:py-32">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <img src={theologyImg} alt="" loading="lazy" width={1280} height={896} className="w-full aspect-[4/5] object-cover" />
          </div>
          <div className="md:col-span-7 md:pl-6">
            <p className="eyebrow mb-3">Theology Forum</p>
            <h2 className="serif text-4xl md:text-5xl leading-tight">{t("神学争鸣", "A forum for theology in truth and love")}</h2>
            <p className="mt-6 text-lg text-foreground/80 leading-relaxed">
              {t(
                "我们邀请不同传统的神学家与牧者，就当代教会与社会的关键问题展开严谨而温和的讨论：圣经解释、教会与社会、神学家观点。",
                "We invite theologians and pastors from different traditions to engage rigorously and graciously with today's key questions — Scripture, church and society, voices in conversation."
              )}
            </p>
            <Link to="/theology" className="inline-flex items-center gap-2 mt-10 text-sm uppercase tracking-widest text-accent">
              {t("进入神学争鸣", "Enter the forum")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CONVERSATIONS & EVENTS — dynamic */}
      <section className="bg-primary text-primary-foreground">
        <div className="container-prose py-24">
          <div className="flex items-end justify-between mb-6">
            <div>
              <p className="eyebrow mb-3 text-primary-foreground/60">Conversations & Events</p>
              <h2 className="serif text-4xl md:text-5xl">{t("对话与活动", "Conversations & Events")}</h2>
            </div>
            <Link to="/events" className="hidden sm:inline-flex text-sm uppercase tracking-widest items-center gap-1.5 text-primary-foreground/80 hover:text-accent">
              {t("全部活动", "Explore Events")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <p className="max-w-2xl text-primary-foreground/80 leading-relaxed mb-12">
            {t(
              "通过访谈、教育论坛与跨文化对话，将人们联结在一起。",
              "Bringing people together through interviews, educational forums, and cross-cultural dialogue."
            )}
          </p>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="border border-primary-foreground/15 p-6">
              <p className="eyebrow text-accent mb-3">Featured Interview</p>
              <p className="serif text-lg leading-snug">{t(
                "与参与 MBI 对谈的学者、教育者与事工领袖相见。",
                "Meet the scholars, educators, and ministry leaders joining MBI conversations."
              )}</p>
            </div>
            <div className="border border-primary-foreground/15 p-6">
              <p className="eyebrow text-accent mb-3">Educational Forums</p>
              <p className="serif text-lg leading-snug">{t(
                "公共讨论与学习活动正在筹备之中。",
                "Public discussions and learning events are currently in development."
              )}</p>
            </div>
            <div className="border border-primary-foreground/15 p-6">
              <p className="eyebrow text-accent mb-3">Upcoming Initiatives</p>
              <p className="serif text-lg leading-snug">{t(
                "新的访谈、论坛与合作项目即将公布。",
                "New interviews, forums, and collaborative projects will be announced soon."
              )}</p>
            </div>
          </div>
          {events.length === 0 ? null : (
            <div className="grid md:grid-cols-3 gap-6">
              {events.map((e: PublicEvent) => {
                const title = pickLocalized(lang, { zh: e.title_zh, en: e.title_en, es: e.title_es });
                const subtitle = lang === "zh" ? (e.title_en ?? "") : (lang === "en" ? e.title_zh : (e.title_en ?? e.title_zh));
                return (
                  <Link
                    key={e.id}
                    to="/events/$id"
                    params={{ id: e.id }}
                    className="block border border-primary-foreground/15 p-6 hover:border-accent transition-colors"
                  >
                    <div className="aspect-[16/10] mb-5 overflow-hidden bg-primary-foreground/5">
                      <img src={e.cover_url || eventImg} alt="" loading="lazy" width={1280} height={896} className="h-full w-full object-cover opacity-90" />
                    </div>
                    <p className="text-xs uppercase tracking-widest text-accent">
                      {fmtDate(e.start_at)}
                    </p>
                    <h3 className="serif text-xl mt-2">{title}</h3>
                    {subtitle && lang !== "en" && <p className="serif italic text-sm text-primary-foreground/60 mt-1">{subtitle}</p>}
                    {e.location && (
                      <div className="mt-5 text-sm text-primary-foreground/70">{e.location}</div>
                    )}
                  </Link>
                );
              })}
            </div>
          )}
          <div className="mt-10">
            <Link to="/events" className="inline-flex text-sm uppercase tracking-widest items-center gap-1.5 text-accent">
              {t("探索活动", "Explore Events")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>


      {/* JOURNAL — dynamic latest issue */}
      <section className="bg-secondary/40 border-y border-border/70">
        <div className="container-prose py-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src={latestIssue?.cover_url || journalImg}
              alt=""
              loading="lazy"
              width={1280}
              height={896}
              className="w-full aspect-[4/5] object-cover shadow-[0_30px_60px_-30px_rgba(45,36,24,0.35)]"
            />
          </div>
          <div>
            <p className="eyebrow mb-3">
              {t("桥梁季刊", "Bridge Quarterly")}
              {latestIssue && ` · Vol. ${latestIssue.volume} No. ${latestIssue.issue_number}`}
            </p>
            <h2 className="serif text-4xl md:text-5xl leading-tight">
              {latestIssue
                ? pickLocalized(lang, { zh: latestIssue.title_zh, en: latestIssue.title_en, es: latestIssue.title_es })
                : t("电子期刊即将上线", "Journal coming soon")}
            </h2>
            {latestIssue && (
              <p className="mt-6 text-foreground/80 leading-relaxed">
                {pickLocalized(lang, { zh: latestIssue.summary_zh, en: latestIssue.summary_en, es: latestIssue.summary_es })}
              </p>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              {latestIssue ? (
                <>
                  <Link to="/journal/$id" params={{ id: latestIssue.id }} className="bg-accent text-accent-foreground px-6 py-3 text-sm tracking-widest uppercase">
                    {t("阅读本期", "Read this issue")}
                  </Link>
                  {latestIssue.pdf_url && (
                    <a href={latestIssue.pdf_url} target="_blank" rel="noopener" className="border border-foreground/30 px-6 py-3 text-sm tracking-widest uppercase">PDF</a>
                  )}
                </>
              ) : (
                <Link to="/journal" className="border border-foreground/30 px-6 py-3 text-sm tracking-widest uppercase">
                  {t("查看所有期次", "Browse issues")}
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="container-prose py-32 text-center">
        <p className="eyebrow mb-6">Truth · Grace · Dialogue · Service · Hope</p>
        <p className="serif text-3xl md:text-5xl leading-tight max-w-4xl mx-auto">
          {t("让福音成为文化之间的桥梁。", "Let the Gospel be a bridge between cultures.")}
        </p>
        <Link to="/about" className="inline-flex items-center gap-2 mt-10 text-sm uppercase tracking-widest text-accent">
          {t("了解我们的愿景与原则", "Read our vision & principles")} <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </SiteShell>
  );
}

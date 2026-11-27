import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, BookOpen, ExternalLink, Globe2, Heart, Users } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { ConversationsCarousel } from "@/components/site/ConversationsCarousel";

import { useLang } from "@/lib/i18n";
import { pickLocalized } from "@/lib/pickLocalized";
import { listPublishedEvents, listPublishedIssues, type PublicEvent } from "@/lib/content.functions";
import { archivedHomepageNews, faithPublicLife } from "@/lib/news-content";
import { FaithPublicLifeText } from "@/components/site/FaithPublicLifeText";
import { bridgeConversationDocuments } from "@/lib/bridge-conversation-documents";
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
  const newsItems = faithPublicLife;
  const earlierNews = archivedHomepageNews.slice(0, 4);
  const [showEarlier, setShowEarlier] = useState(false);
  const [expandedArticle, setExpandedArticle] = useState<number | null>(null);

  return (
    <SiteShell>
      {/* LATEST INTERVIEW */}
      <section className="container-prose pt-10 pb-14 md:pt-14">
        <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-center">
          <div className="md:col-span-7">
            <ConversationsCarousel />
          </div>
          <div className="md:col-span-5">
            <span className="rule mb-6" />
            <p className="eyebrow mb-4 text-accent">{t("最新访谈", "Latest MBI Interview")}</p>
            <h2 className="serif text-4xl md:text-5xl leading-tight">
              {t("来自《桥梁对话》", "From Bridge Conversations")}
            </h2>
            <p className="mt-6 text-foreground/80 leading-relaxed">
              {t(
                "跨越文化、基督教传统与当代议题的对话。",
                "Conversations across cultures, Christian traditions, and contemporary issues."
              )}
            </p>
            <Link
              to="/bridge-conversations"
              className="inline-flex items-center gap-2 mt-8 text-sm uppercase tracking-widest text-accent"
            >
              {t("进入桥梁对话", "Explore Bridge Conversations")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* NEW BRIDGE CONVERSATIONS */}
      <section className="container-prose pb-16 md:pb-20">
        <div className="flex items-end justify-between gap-6 mb-8">
          <div>
            <p className="eyebrow mb-3 text-accent">Bridge Conversations</p>
            <h2 className="serif text-3xl md:text-4xl leading-tight">
              Seeking Unity in the Chinese Church Amid Differences
            </h2>
          </div>
          <Link to="/bridge-conversations" className="hidden sm:inline-flex items-center gap-2 text-sm uppercase tracking-widest text-accent shrink-0">
            {t("查看访谈", "View Interviews")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {bridgeConversationDocuments.map((item) => (
            <article key={item.id}>
              <a href={`/bridge-conversations#${item.id}`} aria-label={`Read interview with ${item.subtitle.split(",")[0]}`} className="group block overflow-hidden bg-secondary/40">
                <img
                  src={item.photo}
                  alt={item.photoAlt}
                  loading="lazy"
                  width={1448}
                  height={1086}
                  className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </a>
              <p className="eyebrow mt-5 text-accent">{item.subtitle.split(",")[0]}</p>
              <a href={`/bridge-conversations#${item.id}`} className="group block">
                <h3 className="serif text-2xl md:text-3xl mt-2 leading-snug group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-foreground/70">{item.subtitle.split(",").slice(0, 2).join(",")}</p>
              </a>
            </article>
          ))}
        </div>
        <Link to="/bridge-conversations" className="sm:hidden inline-flex items-center gap-2 mt-7 text-sm uppercase tracking-widest text-accent">
          {t("查看访谈", "View Interviews")} <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      {/* HERO */}

      <section className="relative">
        <div className="absolute inset-0">
          <img src={hero} alt="" width={1920} height={1280} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
        </div>
        <div className="relative container-prose pt-28 pb-32 md:pt-40 md:pb-44">
          <p className="eyebrow mb-5 text-accent">Multicultural Bridge Initiative</p>
          <h1 className="serif text-5xl md:text-7xl lg:text-[5.5rem] leading-[0.98] text-foreground max-w-4xl">
            {t("以真理、恩典与理解搭建桥梁。", "Building Bridges Through Truth, Grace, and Understanding.")}
          </h1>
          <p className="mt-8 max-w-2xl text-base md:text-lg text-foreground/80 leading-relaxed">
            {t(
              "MBI 是一个国际性的教育事工，致力于促进跨文化理解、鼓励健康的神学对话，并以圣经的视角回应当今文化与公共议题。",
              "An international educational initiative dedicated to fostering cross-cultural understanding, encouraging healthy theological dialogue, and engaging today's cultural and public questions from a biblical perspective."
            )}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/journal" className="bg-accent text-accent-foreground px-6 py-3 text-sm tracking-[0.18em] uppercase inline-flex items-center gap-2 hover:bg-accent/90">
              {t("进入期刊", "Explore the Journal")} <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/news" className="border border-foreground/30 text-foreground px-6 py-3 text-sm tracking-[0.18em] uppercase hover:border-accent hover:text-accent">
              {t("最新新闻", "Latest News")}
            </Link>
            <Link to="/about" className="px-6 py-3 text-sm tracking-[0.18em] uppercase text-foreground/70 hover:text-accent">
              {t("关于 MBI", "About MBI")} →
            </Link>
          </div>
        </div>

      </section>

      {/* MISSION */}
      <section className="container-prose py-24 md:py-32">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <span className="rule mb-6" />
            <p className="eyebrow mb-4">{t("我们是谁", "Who We Are")}</p>
            <h2 className="serif text-4xl md:text-5xl leading-tight">
              {t(
                "在多元世界中坚守真理、恩典与理解。",
                "Truth, Grace, and Understanding in a Pluralistic World."
              )}
            </h2>
          </div>
          <div className="md:col-span-7 md:pl-10 md:border-l border-border">
            <p className="text-lg text-foreground/80 leading-relaxed">
              {t(
                "MBI 是一个国际性的非营利事工，致力于通过教育、对话与相互理解，跨越文化、基督教传统与全球社群搭建桥梁。我们鼓励深思熟虑的交流，传递圣经的智慧，并在文化与神学的差异之上培养更深的理解。",
                "MBI is an international nonprofit initiative dedicated to building bridges across cultures, Christian traditions, and global communities through education, dialogue, and mutual understanding. We encourage thoughtful conversations, promote biblical wisdom, and cultivate greater understanding across cultural and theological differences."
              )}
            </p>
            <div className="mt-10 grid sm:grid-cols-2 gap-6">
              {[
                {
                  icon: Globe2,
                  zhTitle: "跨文化对话",
                  enTitle: "Cross-cultural Dialogue",
                  zhBody: "通过教育、交谈与真诚的关系，在不同文化间建立理解。",
                  enBody: "Building understanding across cultures through education, conversation, and meaningful relationships.",
                },
                {
                  icon: BookOpen,
                  zhTitle: "神学反思",
                  enTitle: "Theological Reflection",
                  zhBody: "以真理、恩典与思想的严谨探索圣经与基督教思想。",
                  enBody: "Exploring Scripture and Christian thought with truth, grace, and intellectual integrity.",
                },
                {
                  icon: Users,
                  zhTitle: "教育事工",
                  enTitle: "Educational Initiatives",
                  zhBody: "通过论坛、访谈与学习资源，装备教育者、学生、教会与社区。",
                  enBody: "Equipping educators, students, churches, and communities through forums, interviews, and learning resources.",
                },
                {
                  icon: Heart,
                  zhTitle: "全球合作",
                  enTitle: "Global Partnerships",
                  zhBody: "连接基督徒领袖、机构与组织，促成合作与彼此学习。",
                  enBody: "Connecting Christian leaders, institutions, and organizations for collaboration and mutual learning.",
                },
              ].map(({ icon: Icon, zhTitle, enTitle, zhBody, enBody }) => (
                <div key={enTitle} className="flex gap-4">
                  <Icon className="h-5 w-5 mt-1 text-accent shrink-0" />
                  <div>
                    <p className="serif text-lg">{t(zhTitle, enTitle)}</p>
                    <p className="mt-1.5 text-sm text-foreground/70 leading-relaxed">{t(zhBody, enBody)}</p>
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
                <div className="group block">
                  {n.category && <p className="eyebrow text-foreground/60">{n.category}{n.source ? ` · ${n.source}` : ""}</p>}
                  <h3 className="serif text-2xl md:text-3xl mt-2 leading-snug group-hover:text-accent transition-colors">{n.title}</h3>
                  <p className="mt-3 text-[0.95rem] text-foreground/75 leading-relaxed line-clamp-2 max-w-3xl">{n.summary}</p>
                  {n.source && n.url && (
                    <a href={n.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm text-accent hover:underline">
                      <ExternalLink className="h-3.5 w-3.5" /> {n.source}
                    </a>
                  )}
                  {n.fullTextId && (
                    <>
                      <button
                        type="button"
                        onClick={() => setExpandedArticle(expandedArticle === n.fullTextId ? null : n.fullTextId ?? null)}
                        className="mt-4 block text-sm uppercase tracking-widest text-accent hover:underline"
                      >
                        {expandedArticle === n.fullTextId ? t("收起全文", "Show less") : t("阅读更多", "Read more")}
                      </button>
                      {expandedArticle === n.fullTextId && <FaithPublicLifeText key={n.fullTextId} articleNumber={n.fullTextId} />}
                    </>
                  )}
                  {!n.fullTextId && n.source && (
                    <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-accent">
                      <ExternalLink className="h-3.5 w-3.5" /> {n.source}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          {earlierNews.length > 0 && (
            <div className="mt-8">
              <button
                type="button"
                onClick={() => setShowEarlier((value) => !value)}
                className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-accent hover:underline"
              >
                {showEarlier ? t("收起旧文章", "Show less") : t("阅读更多", "Read more")} <ArrowRight className={`h-4 w-4 transition-transform ${showEarlier ? "rotate-90" : ""}`} />
              </button>
              {showEarlier && (
                <ul className="mt-8 divide-y divide-border/70 border-t border-border/70 pt-8">
                  {earlierNews.map((n) => (
                    <li key={n.title} className="py-6 first:pt-0">
                      <a href={n.url} target="_blank" rel="noopener noreferrer" className="group block">
                        {n.category && <p className="eyebrow text-foreground/60">{n.category}{n.source ? ` · ${n.source}` : ""}</p>}
                        <h3 className="serif text-xl md:text-2xl mt-2 leading-snug group-hover:text-accent transition-colors">{n.title}</h3>
                        <p className="mt-2 text-sm text-foreground/75 leading-relaxed max-w-3xl">{n.summary}</p>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
          <div className="mt-10 sm:hidden">
            <Link to="/news" className="inline-flex text-sm uppercase tracking-widest text-accent items-center gap-1.5">
              {t("查看全部", "View all")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>


      {/* THEOLOGY */}
      <section className="container-prose py-24 md:py-32">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <img src={theologyImg} alt="" loading="lazy" width={1280} height={896} className="w-full aspect-[4/5] object-cover" />
            <Link to="/theology" className="inline-flex items-center gap-2 mt-8 text-sm uppercase tracking-widest text-accent">
              {t("进入神学栏目", "Enter Theology")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="md:col-span-7 md:pl-6">
            <p className="eyebrow mb-3">Theology</p>
            <h2 className="serif text-4xl md:text-5xl leading-tight">
              {t("圣经真理与当代世界的对话。", "Biblical truth in conversation with today's world.")}
            </h2>
            <p className="mt-6 text-lg text-foreground/80 leading-relaxed">
              {t(
                "以圣经与基督教思想为根基，理解文化、教育、领导力、科技与公共生活。",
                "Exploring Scripture and Christian thought to better understand culture, education, leadership, technology, and public life."
              )}
            </p>

            <ul className="mt-10 space-y-8">
              <li>
                <p className="eyebrow text-foreground/60">Lausanne Movement</p>
                <a
                  href="https://lausanne.org/report/state-of-the-great-commission/christian-faith-and-technology"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block mt-2"
                >
                  <h3 className="serif text-2xl leading-snug group-hover:text-accent transition-colors">
                    Christian Faith and Technology
                  </h3>
                  <p className="mt-2 text-[0.95rem] text-foreground/75 leading-relaxed">
                    {t(
                      "基督徒当如何在忠于圣经真理、维护人的尊严与教会使命的前提下，回应新兴科技？",
                      "How should Christians engage emerging technologies while remaining faithful to biblical truth, human dignity, and the mission of the Church?"
                    )}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-accent">
                    <ExternalLink className="h-3.5 w-3.5" /> Lausanne Movement
                  </p>
                </a>
              </li>

              <li>
                <p className="eyebrow text-foreground/60">Timothy Dalrymple · Christianity Today</p>
                <a
                  href="https://www.christianitytoday.com/2023/06/generative-ai-image-god-artificial-intelligence-editorial/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block mt-2"
                >
                  <h3 className="serif text-2xl leading-snug group-hover:text-accent transition-colors">
                    When We Make Intelligence in Our Image
                  </h3>
                  <p className="mt-2 text-[0.95rem] text-foreground/75 leading-relaxed">
                    {t(
                      "关于人工智能、创造力，以及在生成式 AI 时代承载神形象之意义的神学反思。",
                      "A theological reflection on artificial intelligence, creativity, and what it means to bear the image of God in the age of generative AI."
                    )}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-accent">
                    <ExternalLink className="h-3.5 w-3.5" /> Christianity Today
                  </p>
                </a>
              </li>

              <li>
                <p className="eyebrow text-foreground/60">Lausanne Movement</p>
                <a
                  href="https://lausanne.org/content/covenant/lausanne-covenant"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block mt-2"
                >
                  <h3 className="serif text-2xl leading-snug group-hover:text-accent transition-colors">
                    The Lausanne Covenant
                  </h3>
                  <p className="mt-2 text-[0.95rem] text-foreground/75 leading-relaxed">
                    {t(
                      "关于福音、教会、宣教以及基督徒在当代世界之责任的最具影响力的福音派宣言之一。",
                      "One of the most influential evangelical statements on the Gospel, the Church, mission, and Christian responsibility in the modern world."
                    )}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-accent">
                    <ExternalLink className="h-3.5 w-3.5" /> Lausanne Movement
                  </p>
                </a>
              </li>
            </ul>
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
            <p className="eyebrow mb-3 text-accent">MBI Journal · The Editorial Voice of MBI</p>
            <h2 className="serif text-4xl md:text-5xl leading-tight">
              {t("MBI 期刊", "MBI Journal")}
            </h2>
            <p className="mt-4 serif italic text-lg text-stone-warm">
              {t("第 001 期 · 筹备中", "Issue No. 001 — In Preparation")}
            </p>
            <p className="mt-6 text-foreground/80 leading-relaxed">
              {t(
                "MBI 期刊的创刊号正在筹备中，将刊载围绕神学、教育、文化与公共议题的原创论文、反思、访谈与书评。",
                "The inaugural issue of the MBI Journal is currently in preparation. Featuring original essays, reflections, interviews, and book reviews on theology, education, culture, and public life."
              )}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/journal" className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 text-sm tracking-widest uppercase">
                {t("进入期刊", "Explore the Journal")} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* CLOSING */}
      <section className="container-prose py-32 text-center">
        <p className="eyebrow mb-6 text-accent">Truth · Grace · Understanding</p>
        <p className="serif text-3xl md:text-5xl leading-tight max-w-4xl mx-auto">
          {t(
            "以教育、对话与相互理解，跨越文化、基督教传统与当代议题，搭建桥梁。",
            "Building bridges across cultures, Christian traditions, and contemporary issues through education, dialogue, and mutual understanding."
          )}
        </p>
        <blockquote className="mt-10 serif italic text-xl md:text-2xl text-foreground/80 max-w-2xl mx-auto">
          &ldquo;{t(
            "我们并非要抹去彼此的差异，而是要在差异之上搭建桥梁。",
            "We do not seek to erase our differences, but to build bridges across them."
          )}&rdquo;
        </blockquote>
        <Link to="/about" className="inline-flex items-center gap-2 mt-10 text-sm uppercase tracking-widest text-accent">
          {t("了解 MBI", "Learn More About MBI")} <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </SiteShell>
  );
}

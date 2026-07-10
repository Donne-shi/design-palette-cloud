import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { SiteShell, PageHero } from "@/components/site/SiteShell";
import { useLang } from "@/lib/i18n";
import { pickLocalized } from "@/lib/pickLocalized";
import { BookOpenText, FileDown, Archive } from "lucide-react";
import { listPublishedIssues, type PublicIssue } from "@/lib/content.functions";

export const Route = createFileRoute("/journal")({
  loader: () => listPublishedIssues(),
  head: () => ({
    meta: [
      { title: "MBI Journal · The Editorial Voice of MBI" },
      { name: "description", content: "MBI Journal — original essays, reflections, conversations, and reviews on theology, education, culture, and public life." },
      { property: "og:title", content: "MBI Journal — The Editorial Voice of MBI" },
      { property: "og:description", content: "Original essays, reflections, interviews, and book reviews on theology, education, culture, and public life." },
      { property: "og:url", content: "https://bridgeaway.org/journal" },
    ],
    links: [{ rel: "canonical", href: "https://bridgeaway.org/journal" }],
  }),
  errorComponent: ErrorView,
  component: JournalPage,
});

function JournalPage() {
  const { t, lang } = useLang();
  const issues = Route.useLoaderData() as PublicIssue[];
  const [latest, ...rest] = issues;

  const previewArticles = [
    { section: "Editorial", en: "Why Dialogue Still Matters", zh: "为何对话依然重要", blurb: { en: "Building bridges begins with listening before speaking.", zh: "搭建桥梁始于聆听，而非发言。" } },
    { section: "Essay", en: "Truth, Grace, and Wisdom", zh: "真理、恩典与智慧", blurb: { en: "A theological framework for understanding today's world through biblical truth, gracious engagement, and practical wisdom.", zh: "以圣经真理、恩典参与和实践智慧理解当代世界的神学框架。" } },
    { section: "Essay", en: "Education Beyond Information", zh: "超越信息的教育", blurb: { en: "Why Christian education is about formation—not merely the transfer of knowledge.", zh: "基督教教育关乎生命塑造，而不仅仅是知识传递。" } },
    { section: "Reflection", en: "What Does It Mean to Lead?", zh: "领导意味着什么？", blurb: { en: "Biblical leadership begins with humility, service, and faithful stewardship.", zh: "圣经中的领导始于谦卑、服事与忠心的托管。" } },
    { section: "Book Review", en: "Reading Mere Christianity Today", zh: "今日重读《返璞归真》", blurb: { en: "Why C. S. Lewis continues to shape Christian imagination across generations.", zh: "为何 C. S. 路易斯持续影响世代的基督徒想象。" } },
    { section: "Perspective", en: "Faith Across Cultures", zh: "跨文化的信仰", blurb: { en: "Learning to listen, understand, and grow through conversations across cultures and Christian traditions.", zh: "在跨文化与跨传统的对话中学习聆听、理解与成长。" } },
  ];

  const editorialSections = [
    { en: "Editorial", zh: "编辑视角", blurb: { en: "The editorial voice of MBI addressing issues shaping theology, education, culture, and public life.", zh: "MBI 就神学、教育、文化与公共生活等议题所发出的编辑声音。" } },
    { en: "Essays", zh: "长文", blurb: { en: "Long-form articles offering thoughtful engagement with Scripture, Christian thought, and contemporary challenges.", zh: "对圣经、基督教思想与当代挑战的深度长文。" } },
    { en: "Reflections", zh: "反思", blurb: { en: "Short reflections connecting biblical wisdom with everyday life, learning, and ministry.", zh: "连接圣经智慧与日常生活、学习与事工的短篇反思。" } },
    { en: "Conversations", zh: "对谈", blurb: { en: "Interviews and dialogues with scholars, educators, pastors, ministry leaders, and practitioners from around the world.", zh: "与全球学者、教育者、牧者、事工领袖及实践者的访谈与对话。" } },
    { en: "Book Reviews", zh: "书评", blurb: { en: "Critical engagement with influential books in theology, education, leadership, history, culture, and public life.", zh: "对神学、教育、领导力、历史、文化与公共生活领域重要书籍的批判性阅读。" } },
    { en: "Perspectives", zh: "观点", blurb: { en: "Guest contributions presenting thoughtful Christian perspectives from diverse cultural and theological contexts.", zh: "来自不同文化与神学传统的客座作者所提供的基督徒视角。" } },
  ];

  return (
    <SiteShell>
      <PageHero
        eyebrow="MBI Journal · The Editorial Voice of MBI"
        titleZh={t("MBI 期刊", "MBI Journal")}
        titleEn=""
        lead={t(
          "MBI 期刊是 MBI 的编辑出版物，刊载关于神学、教育、文化与公共生活的原创论文、反思、对谈与书评。我们不仅报道事件，更致力于培育有思想的对话、鼓励圣经智慧、参与真正要紧的对话。",
          "The MBI Journal is the editorial publication of MBI, featuring original essays, reflections, conversations, and reviews on theology, education, culture, and public life. Rather than simply reporting events, we seek to cultivate thoughtful dialogue, encourage biblical wisdom, and contribute to conversations that matter."
        )}
      />

      {/* Current Issue */}
      <section className="container-prose py-20 grid md:grid-cols-12 gap-12 items-start">
        <div className="md:col-span-5">
          {latest?.cover_url ? (
            <img src={latest.cover_url} alt="" loading="lazy" className="w-full aspect-[3/4] object-cover shadow-[0_30px_60px_-30px_rgba(45,36,24,0.35)]" />
          ) : (
            <div className="w-full aspect-[3/4] bg-secondary border border-border grid place-items-center text-stone-warm serif italic">
              {t("封面即将公布", "Cover coming soon")}
            </div>
          )}
          {latest && (
            <div className="mt-6 flex gap-3 flex-wrap">
              <Link to="/journal/$id" params={{ id: latest.id }} className="inline-flex items-center gap-1.5 bg-accent text-accent-foreground px-5 py-2.5 text-sm tracking-widest uppercase">
                <BookOpenText className="h-4 w-4" /> {t("阅读本期", "Read issue")}
              </Link>
              {latest.pdf_url && (
                <a href={latest.pdf_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 border border-input px-5 py-2.5 text-sm tracking-widest uppercase">
                  <FileDown className="h-4 w-4" /> PDF
                </a>
              )}
            </div>
          )}
        </div>
        <div className="md:col-span-7">
          <p className="eyebrow mb-3 text-accent">Current Issue</p>
          <p className="serif italic text-lg text-stone-warm mb-2">
            {latest
              ? `Vol.${latest.volume} · Issue ${latest.issue_number}${latest.published_at ? ` · ${new Date(latest.published_at).toLocaleDateString()}` : ""}`
              : "Issue No. 001 — In Preparation"}
          </p>
          <h2 className="serif text-4xl md:text-5xl leading-tight">
            {latest
              ? pickLocalized(lang, { zh: latest.title_zh, en: latest.title_en, es: latest.title_es })
              : t("对话的根基", "Foundations for Dialogue")}
          </h2>
          <p className="mt-6 text-foreground/80 leading-relaxed">
            {latest && (latest.summary_zh || latest.summary_en || latest.summary_es)
              ? pickLocalized(lang, { zh: latest.summary_zh, en: latest.summary_en, es: latest.summary_es })
              : t(
                  "MBI 期刊的创刊号正在筹备中。首期将介绍未来出版物所要展开的核心主题：神学、教育、文化、领导力与全球基督教。我们的编辑团队正在筹备原创论文、访谈、反思与书评，出版细节将在未来数月内公布。",
                  "The inaugural issue of the MBI Journal is currently in preparation. This first issue introduces the themes that will shape our future publications: theology, education, culture, leadership, and global Christianity. Our editorial team is currently preparing original essays, interviews, reflections, and book reviews. Publication details will be announced in the coming months."
                )}
          </p>
        </div>
      </section>

      {/* Preview Articles */}
      <section className="bg-secondary/40 border-y border-border/70 py-20">
        <div className="container-prose">
          <p className="eyebrow mb-3">Preview Articles</p>
          <h2 className="serif text-3xl md:text-4xl mb-4">{t("首期抢先阅读", "A preview of selected articles")}</h2>
          <p className="text-foreground/75 max-w-2xl mb-10 leading-relaxed">
            {t(
              "以下是正在为第 001 期筹备的部分文章预览。",
              "A preview of selected articles currently being prepared for Issue No. 001."
            )}
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {previewArticles.map((a) => (
              <article key={a.en} className="border border-border bg-card p-6 h-full flex flex-col">
                <p className="eyebrow text-accent mb-3">{a.section}</p>
                <h3 className="serif text-xl leading-snug">{t(a.zh, a.en)}</h3>
                <p className="serif italic text-sm text-stone-warm mt-2">By MBI Editorial Team</p>
                <p className="text-xs uppercase tracking-widest text-stone-warm mt-1">Coming in Issue No. 001</p>
                <p className="mt-4 text-foreground/75 leading-relaxed text-sm">{t(a.blurb.zh, a.blurb.en)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Sections */}
      <section className="container-prose py-20">
        <p className="eyebrow mb-3">Editorial Sections</p>
        <h2 className="serif text-3xl md:text-4xl mb-10">{t("栏目设置", "What we publish")}</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {editorialSections.map((s) => (
            <div key={s.en} className="border-t-2 border-accent pt-5">
              <h3 className="serif text-xl">{t(s.zh, s.en)}</h3>
              <p className="mt-3 text-foreground/75 leading-relaxed text-sm">{t(s.blurb.zh, s.blurb.en)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial Policy */}
      <section className="bg-secondary/40 border-y border-border/70 py-20">
        <div className="container-prose grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <p className="eyebrow mb-3">Editorial Policy</p>
            <h2 className="serif text-3xl md:text-4xl leading-tight">{t("编辑方针", "Our editorial standards")}</h2>
          </div>
          <div className="md:col-span-7 space-y-5 text-foreground/85 leading-relaxed">
            <p>{t(
              "MBI 期刊致力于出版有思想、以圣经为根基、在学术上负责任的写作。我们欢迎多元的基督教观点，同时鼓励彼此尊重的对话、严谨的学术研究，以及对当代议题的忠信参与。",
              "The MBI Journal seeks to publish thoughtful, biblically grounded, and intellectually responsible writing. We welcome diverse Christian perspectives while encouraging respectful dialogue, careful scholarship, and faithful engagement with contemporary issues."
            )}</p>
            <p>{t(
              "原创性、诚信与恩慈的参与是我们编辑标准的核心。虽然作者可能代表不同的基督教传统，但所有出版作品都应根植于圣经信仰与相互尊重之上，推动具有建设性的对话。",
              "Originality, integrity, and charitable engagement are central to our editorial standards. While contributors may represent different Christian traditions, all published work should promote constructive dialogue rooted in biblical faith and mutual respect."
            )}</p>
          </div>
        </div>
      </section>

      {/* Write for MBI */}
      <section className="container-prose py-20 grid md:grid-cols-12 gap-12">
        <div className="md:col-span-5">
          <p className="eyebrow mb-3">Write for MBI</p>
          <h2 className="serif text-3xl md:text-4xl leading-tight">{t("为 MBI 撰稿", "Contribute to the Journal")}</h2>
          <p className="mt-6 text-foreground/80 leading-relaxed">
            {t(
              "MBI 欢迎来自学者、教育者、牧者、事工领袖及实践者的深度稿件，其作品应体现我们对圣经信仰、学术诚信与彼此尊重的委身。",
              "MBI welcomes thoughtful contributions from scholars, educators, pastors, ministry leaders, and practitioners whose work reflects our commitment to biblical faith, intellectual integrity, and respectful dialogue."
            )}
          </p>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            {t(
              "我们诚邀您就神学、教育、文化、领导力与公共生活撰写原创论文、反思、书评、访谈及其他写作。",
              "We invite original essays, reflections, book reviews, interviews, and other writings that contribute to meaningful conversations on theology, education, culture, leadership, and public life."
            )}
          </p>
        </div>
        <div className="md:col-span-7">
          <p className="eyebrow mb-4">Submission Guidelines</p>
          <ul className="space-y-3 text-foreground/85 leading-relaxed">
            <li>· {t("以英文撰写的原创、未发表稿件。", "Original, unpublished work in English.")}</li>
            <li>· {t("文章篇幅通常为 1,000–3,500 词。", "Articles are typically 1,000–3,500 words.")}</li>
            <li>· {t("稿件由 MBI 编辑团队审阅。", "Submissions are reviewed by the MBI Editorial Team.")}</li>
            <li>· {t("作者可能会被邀请在发表前进行修订。", "Authors may be invited to revise their manuscripts before publication.")}</li>
            <li>· {t("MBI 保留就清晰、风格、语法与篇幅进行编辑的权利，同时保留作者原意。", "MBI reserves the right to edit accepted submissions for clarity, style, grammar, and length while preserving the author's intended meaning.")}</li>
          </ul>
          <div className="mt-8 border border-border bg-card p-6">
            <p className="eyebrow mb-2">Submit Your Manuscript</p>
            <a href="mailto:INFO.BRIDGEAWAY@GMAIL.COM" className="serif text-lg hover:text-accent">INFO.BRIDGEAWAY@GMAIL.COM</a>
            <p className="mt-3 text-sm text-muted-foreground">
              {t(
                "如对投稿、编辑合作或未来专题号有一般性咨询，请通过邮件联系编辑团队。",
                "For general inquiries regarding submissions, editorial collaboration, or future special issues, please contact the editorial team by email."
              )}
            </p>
          </div>
        </div>
      </section>

      {rest.length > 0 && (
        <section className="bg-secondary/40 border-y border-border/70 py-20">
          <div className="container-prose">
            <p className="eyebrow mb-3 flex items-center gap-2"><Archive className="h-4 w-4 text-accent" /> Archive</p>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
              {rest.map((iss) => (
                <Link key={iss.id} to="/journal/$id" params={{ id: iss.id }} className="border border-border bg-card p-6 hover:border-accent transition-colors block">
                  <p className="text-xs uppercase tracking-widest text-stone-warm">Vol.{iss.volume} · Issue {iss.issue_number}</p>
                  <p className="serif text-xl mt-2">{pickLocalized(lang, { zh: iss.title_zh, en: iss.title_en, es: iss.title_es })}</p>
                  {iss.published_at && <p className="serif italic text-sm text-stone-warm mt-1">{new Date(iss.published_at).toLocaleDateString()}</p>}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="container-prose py-16 text-center text-xs uppercase tracking-widest text-stone-warm">
        © MBI Journal · Published by MBI Editorial Team
      </section>
    </SiteShell>
  );
}

function ErrorView({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  return (
    <SiteShell>
      <div className="container-prose py-24 text-center">
        <h1 className="serif text-2xl">Failed to load</h1>
        <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
        <button onClick={() => { router.invalidate(); reset(); }} className="mt-6 bg-accent text-accent-foreground px-4 py-2 text-sm uppercase tracking-wider">Try again</button>
      </div>
    </SiteShell>
  );
}

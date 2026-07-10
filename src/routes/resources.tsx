import { createFileRoute } from "@tanstack/react-router";
import { SiteShell, PageHero } from "@/components/site/SiteShell";
import { useLang } from "@/lib/i18n";
import { BookOpen, Play, GraduationCap, BarChart3, Compass, Wrench, ExternalLink } from "lucide-react";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Resources · MBI" },
      { name: "description", content: "Books, articles, courses, videos, research, and digital tools from trusted Christian organizations." },
      { property: "og:title", content: "Resources — MBI" },
      { property: "og:description", content: "Trusted resources for lifelong learning, faithful leadership, and meaningful dialogue." },
      { property: "og:url", content: "/resources" },
    ],
    links: [{ rel: "canonical", href: "/resources" }],
  }),
  component: Resources,
});

type Item = { title: string; author?: string; url: string };
type Section = { key: string; Icon: React.ComponentType<{ className?: string }>; en: string; zh: string; blurb: { en: string; zh: string }; items: Item[] };

const sections: Section[] = [
  {
    key: "read",
    Icon: BookOpen,
    en: "Read",
    zh: "阅读",
    blurb: {
      en: "Essential books and classic writings that continue to shape Christian thought.",
      zh: "持续塑造基督教思想的经典著作。",
    },
    items: [
      { title: "Mere Christianity", author: "C. S. Lewis", url: "https://www.harpercollins.com/products/mere-christianity-c-s-lewis" },
      { title: "The Mission of God", author: "Christopher J. H. Wright", url: "https://ivpress.com/the-mission-of-god" },
      { title: "Center Church", author: "Timothy Keller", url: "https://zondervan.com/products/center-church" },
      { title: "The Cost of Discipleship", author: "Dietrich Bonhoeffer", url: "https://www.scmpress.co.uk/products/the-cost-of-discipleship" },
      { title: "Dominion", author: "Tom Holland", url: "https://basicbooks.com/titles/tom-holland/dominion/9780465093502/" },
    ],
  },
  {
    key: "watch",
    Icon: Play,
    en: "Watch & Listen",
    zh: "观看与聆听",
    blurb: {
      en: "Lectures, interviews, documentaries, and podcasts.",
      zh: "讲座、访谈、纪录片与播客。",
    },
    items: [
      { title: "BibleProject", url: "https://bibleproject.com" },
      { title: "The Veritas Forum", url: "https://www.veritas.org" },
      { title: "The Trinity Forum Conversations", url: "https://www.ttf.org/conversations/" },
      { title: "Unbelievable? Podcast", url: "https://www.premierunbelievable.com" },
      { title: "Ask N. T. Wright Anything Podcast", url: "https://www.askntwright.com" },
    ],
  },
  {
    key: "learn",
    Icon: GraduationCap,
    en: "Learn",
    zh: "学习",
    blurb: {
      en: "Courses, classrooms, and guided Bible learning.",
      zh: "课程、课堂与引导式圣经学习。",
    },
    items: [
      { title: "BibleProject Classroom", url: "https://bibleproject.com/classroom/" },
      { title: "BiblicalTraining", url: "https://www.biblicaltraining.org" },
      { title: "Thirdmill", url: "https://thirdmill.org" },
      { title: "Christianity Explored", url: "https://www.christianityexplored.org" },
      { title: "Alpha", url: "https://alpha.org" },
    ],
  },
  {
    key: "research",
    Icon: BarChart3,
    en: "Research",
    zh: "研究",
    blurb: {
      en: "Research reports, statistics, and global trends.",
      zh: "研究报告、统计数据与全球趋势。",
    },
    items: [
      { title: "Pew Research Center – Religion", url: "https://www.pewresearch.org/religion" },
      { title: "Barna Group", url: "https://www.barna.com" },
      { title: "Center for the Study of Global Christianity", url: "https://www.gordonconwell.edu/center-for-global-christianity" },
      { title: "Open Doors World Watch List", url: "https://www.opendoors.org" },
      { title: "UNESCO Education", url: "https://www.unesco.org/en/education" },
    ],
  },
  {
    key: "discover",
    Icon: Compass,
    en: "Discover",
    zh: "发现",
    blurb: {
      en: "Trusted organizations and ministries worth following.",
      zh: "值得关注的机构与事工。",
    },
    items: [
      { title: "Lausanne Movement", url: "https://lausanne.org" },
      { title: "Langham Partnership", url: "https://langham.org" },
      { title: "Comment Magazine", url: "https://comment.org" },
      { title: "First Things", url: "https://www.firstthings.com" },
      { title: "BioLogos", url: "https://biologos.org" },
    ],
  },
  {
    key: "tools",
    Icon: Wrench,
    en: "Tools",
    zh: "工具",
    blurb: {
      en: "Practical tools for Bible study, teaching, research, and ministry.",
      zh: "圣经研读、教学、研究与事工的实用工具。",
    },
    items: [
      { title: "Logos Bible Software", url: "https://www.logos.com" },
      { title: "STEP Bible", url: "https://www.stepbible.org" },
      { title: "Blue Letter Bible", url: "https://www.blueletterbible.org" },
      { title: "Bible Gateway", url: "https://www.biblegateway.com" },
      { title: "YouVersion Bible App", url: "https://www.youversion.com" },
    ],
  },
];

function Resources() {
  const { t } = useLang();
  return (
    <SiteShell>
      <PageHero
        eyebrow="Resources"
        titleZh={t("值得信赖的学习资源", "Trusted resources for lifelong learning")}
        titleEn=""
        lead={t(
          "我们从世界各地值得信赖的基督教机构收集了书籍、文章、课程、视频、研究与数字工具，以支持终身学习、忠信领导与有意义的对话。",
          "We have gathered books, articles, courses, videos, research, and digital tools from trusted Christian organizations around the world to support lifelong learning, faithful leadership, and meaningful dialogue."
        )}
      />

      {sections.map(({ key, Icon, en, zh, blurb, items }, idx) => (
        <section key={key} className={idx % 2 === 0 ? "container-prose py-16" : "bg-secondary/40 border-y border-border/70"}>
          <div className={idx % 2 === 0 ? "" : "container-prose py-16"}>
            <div className="flex items-center gap-3 mb-2">
              <Icon className="h-6 w-6 text-accent" />
              <h2 className="serif text-3xl md:text-4xl">{t(zh, en)}</h2>
            </div>
            <p className="text-foreground/75 leading-relaxed mb-8 max-w-2xl">{t(blurb.zh, blurb.en)}</p>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((it) => (
                <li key={it.url}>
                  <a
                    href={it.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block border border-border bg-card p-5 hover:border-accent transition-colors h-full"
                  >
                    <p className="serif text-lg leading-snug group-hover:text-accent">{it.title}</p>
                    {it.author && <p className="serif italic text-sm text-stone-warm mt-1">{it.author}</p>}
                    <p className="mt-3 inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-accent">
                      <ExternalLink className="h-3 w-3" /> Visit
                    </p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </SiteShell>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { SiteShell, PageHero } from "@/components/site/SiteShell";
import { useLang } from "@/lib/i18n";
import { ExternalLink, Newspaper, MessagesSquare, Mic, Globe2, Landmark, GraduationCap } from "lucide-react";
import { useState } from "react";
import { latestNews, type NewsItem } from "@/lib/news-content";

export const Route = createFileRoute("/news/")({
  head: () => ({
    meta: [
      { title: "News & Commentary · MBI" },
      { name: "description", content: "Through a Gospel lens — U.S. church news, contemporary issues, and global Christianity, with thoughtful commentary that connects biblical faith to public life." },
      { property: "og:title", content: "News & Commentary — MBI" },
      { property: "og:description", content: "Church news, culture, interviews, and public life — through a Gospel lens." },
      { property: "og:url", content: "https://bridgeaway.org/news" },
    ],
    links: [{ rel: "canonical", href: "https://bridgeaway.org/news" }],
  }),
  component: NewsPage,
});

type Item = NewsItem;

const commentary: Item[] = [
  { title: "AI Has No Place in the Pulpit",
    summary: "Technology can assist ministry, but it cannot replace the pastoral calling or the work of discipleship.",
    source: "Christianity Today", url: "https://www.christianitytoday.com/" },
  { title: "Should We Bring AI into the Church?",
    summary: "An interview exploring both the opportunities and ethical challenges of AI in ministry.",
    source: "Christianity Today", url: "https://www.christianitytoday.com/" },
  { title: "How to Stay Human in an AI World",
    summary: "A reflection on how Christians can resist allowing technology to reshape their understanding of humanity.",
    source: "The Gospel Coalition", url: "https://www.thegospelcoalition.org/" },
];

const interviews: Item[] = [
  { title: "Tim Keller — On Faith, the City, and Cultural Engagement",
    summary: "Tim Keller discusses how Christians can faithfully engage modern cities while remaining rooted in the Gospel, reflecting on church planting and ministry in secular societies.",
    source: "The Gospel Coalition",
    url: "https://www.youtube.com/results?search_query=Tim+Keller+faith+city+cultural+engagement",
    extra: [{ label: "TGC", url: "https://www.thegospelcoalition.org/" }] },
  { title: "Tim Keller, John Piper & D. A. Carson — A Conversation on Pastoral Ministry",
    summary: "Three influential pastors reflect together on preaching, discipleship, and the pastoral vocation across generations.",
    source: "The Gospel Coalition",
    url: "https://www.youtube.com/results?search_query=Tim+Keller+John+Piper+DA+Carson+Conversation" },
  { title: "Truth and Civility in a Polarized Age",
    summary: "Can Christians remain deeply committed to biblical truth while engaging others with humility and civility? A thoughtful discussion for a polarized culture.",
    source: "The Gospel Coalition",
    url: "https://www.thegospelcoalition.org/" },
  { title: "Rebecca McLaughlin — The Secular Creed",
    summary: "Rebecca McLaughlin engages the beliefs of secular culture and helps Christians thoughtfully respond with clarity and compassion.",
    source: "The Gospel Coalition Podcast",
    url: "https://www.youtube.com/results?search_query=Rebecca+McLaughlin+The+Secular+Creed",
    extra: [{ label: "TGC", url: "https://www.thegospelcoalition.org/" }] },
  { title: "Tim Keller — On Suffering, Hope, and the Resurrection",
    summary: "One of Tim Keller's most memorable conversations — reflecting on suffering, mortality, and the resurrection hope for Christians living faithfully amid uncertainty.",
    source: "The Gospel Coalition",
    url: "https://www.thegospelcoalition.org/" },
];

const cultureSociety: Item[] = [
  { title: "Christian Humanism: An Invitation to a Truer Story",
    summary: "A recovery of the Christian humanist vision — placing human dignity, wisdom, and beauty within the story of the Gospel.",
    source: "Comment Magazine", url: "https://comment.org/" },
  { title: "Toward a New Humanism",
    summary: "How Christians can offer a compelling, humane vision in a culture pulled between technocracy and tribalism.",
    source: "First Things", url: "https://firstthings.com/" },
  { title: "Christian Faith and Technology (Lausanne)",
    summary: "As AI and digital technology reshape society, this Lausanne paper explores how Christians can engage technology faithfully — with technology serving human flourishing rather than redefining humanity.",
    source: "Lausanne Movement", url: "https://lausanne.org/executive-summary/christian-faith-and-technology" },
  { title: "Gospel and Culture",
    summary: "John Stott's classic essay on why the Gospel can never be separated from culture — faithful witness requires understanding both Scripture and cultural context.",
    source: "Christianity Today", url: "https://www.christianitytoday.com/1978/04/cornerstone-gospel-and-culture/" },
  { title: "Christ Without Culture",
    summary: "A First Things reflection on the temptation to disengage from culture — and why the Gospel calls Christians into cultural engagement instead.",
    source: "First Things", url: "https://firstthings.com/" },
];

const publicLife: Item[] = [
  { title: "How to Be More Public with Your Faith",
    summary: "Tim Keller explores why many Christians hesitate to speak openly about their faith in secular culture — and how Gospel-shaped humility grounds meaningful public witness.",
    source: "The Gospel Coalition", url: "https://www.thegospelcoalition.org/article/public-faith/" },
  { title: "Reflections on Faith and Politics",
    summary: "How Christians can engage politics without losing the Gospel — resisting both quietism and partisan capture.",
    source: "Gospel in Life", url: "https://gospelinlife.com/" },
  { title: "Patriotism, Race, and the Credit of Love",
    summary: "Peter Meilaender reflects on patriotism and national identity — arguing for a public responsibility rooted in love of neighbor and the common good.",
    source: "Faith and Public Life", url: "https://faithandpubliclife.com/category/essays/" },
  { title: "Building a Humane Economy",
    summary: "A Christian vision of economic life that centers human dignity, work, and the common good rather than efficiency alone.",
    source: "Faith and Public Life", url: "https://faithandpubliclife.com/category/essays/" },
];

const education: Item[] = [
  { title: "Preparing the Next Generation of Leaders for Christian Higher Education",
    summary: "How Christian colleges and universities can cultivate leaders committed to academic excellence, character, and Christ.",
    source: "Council for Christian Colleges & Universities (CCCU)", url: "https://www.cccu.org/magazine/25-years-impact-preparing-next-generation-leaders-christian-higher-education/" },
  { title: "Leadership U — ACSI's Flagship Leadership Development Program",
    summary: "Leadership U equips current and future Christian school leaders through mentoring, strategic planning, governance training, and spiritual formation.",
    source: "ACSI", url: "https://www.acsi.org/" },
  { title: "What We Believe — Leadership Education at Duke Divinity",
    summary: "Duke Divinity's framework for cultivating Christian leaders shaped by theological depth, character, and public service.",
    source: "Leadership Education at Duke Divinity", url: "https://leadership.divinity.duke.edu/what-we-believe/" },
  { title: "Shared Responsibility: Churches and Schools in Leadership Formation",
    summary: "Leadership development should be a shared responsibility between churches and Christian educational institutions — focused not only on skills, but character and lifelong learning.",
    source: "Cardus", url: "https://www.cardus.ca/" },
  { title: "Aspiring Leaders (CEN Australia)",
    summary: "A program equipping the next generation of Christian school leaders through mentoring, formation, and strategic training.",
    source: "Christian Education National (CEN Australia)", url: "https://cen.edu.au/who-we-support/aspiring-leaders/" },
];

const TABS = [
  { key: "latest", Icon: Newspaper, zh: "最新新闻", en: "Latest News",
    zhIntro: "关注全球教会、教育、文化与社会的重要动态。", enIntro: "Stay informed with significant developments in the Church, education, culture, and society from around the world. We curate timely news that helps readers understand the issues shaping Christianity and public life today.",
    items: latestNews },
  { key: "commentary", Icon: MessagesSquare, zh: "公共评论", en: "Public Commentary",
    zhIntro: "从福音视角深入探讨当代议题背后的意义。", enIntro: "Beyond the headlines, we explore why today's issues matter through thoughtful Christian reflection — connecting biblical faith with contemporary questions, encouraging truth, grace, and wisdom in public conversations.",
    items: commentary },
  { key: "interviews", Icon: Mic, zh: "访谈对话", en: "Interviews",
    zhIntro: "与学者、牧者与实践者的对话。", enIntro: "Conversations with scholars, pastors, and practitioners on faith, ministry, and the Christian life.",
    items: interviews },
  { key: "culture", Icon: Globe2, zh: "文化与社会", en: "Culture & Society",
    zhIntro: "以圣经视角审视今日的文化与社会。", enIntro: "Explore the ideas, cultural trends, and social changes shaping our world today, examined through a biblical lens.",
    items: cultureSociety },
  { key: "public", Icon: Landmark, zh: "信仰与公共生活", en: "Faith & Public Life",
    zhIntro: "信仰如何在政治、经济与公共生活中作见证。", enIntro: "How Christian faith bears witness in politics, economics, and public life — with humility and hope.",
    items: publicLife },
  { key: "education", Icon: GraduationCap, zh: "教育与领导力", en: "Education & Leadership",
    zhIntro: "为教育者、学生和领袖装备智慧与远见。", enIntro: "Education shapes character, and leadership shapes communities. We share insights, research, and conversations that equip educators, students, and leaders to serve with wisdom, integrity, and a Gospel-centered vision.",
    items: education },
] as const;

function NewsPage() {
  const { t } = useLang();
  const [active, setActive] = useState<string>("latest");
  const tab = TABS.find((x) => x.key === active) ?? TABS[0];
  const ActiveIcon = tab.Icon;

  return (
    <SiteShell>
      <PageHero
        eyebrow="News & Commentary"
        titleZh={t("以福音视角审视今日世界。", "The events, ideas, and conversations shaping the Church and the world — through a Gospel lens.")}
        titleEn=""
        lead={t(
          "从美国教会新闻与当代议题，到全球基督教的发展，MBI 以深思熟虑的评论，将圣经信仰与公共生活、文化与跨文化理解连结起来。",
          "From U.S. church news and contemporary issues to developments across global Christianity, MBI offers thoughtful commentary that connects biblical faith with public life, culture, and cross-cultural understanding."
        )}
      />

      {/* Tabs */}
      <div className="border-b border-border/70 sticky top-16 lg:top-20 z-20 bg-background/95 backdrop-blur">
        <div className="container-prose">
          <div className="flex gap-1 overflow-x-auto py-3 -mx-1 px-1">
            {TABS.map((x) => {
              const Icon = x.Icon;
              const isActive = x.key === active;
              return (
                <button
                  key={x.key}
                  onClick={() => setActive(x.key)}
                  className={`inline-flex items-center gap-2 whitespace-nowrap px-4 py-2.5 text-xs uppercase tracking-widest transition-colors border ${
                    isActive
                      ? "bg-foreground text-background border-foreground"
                      : "bg-background text-foreground/70 border-border hover:border-accent hover:text-accent"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {t(x.zh, x.en)}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <section className="container-prose py-16">
        <div className="max-w-3xl mb-10">
          <p className="eyebrow mb-3 inline-flex items-center gap-2 text-accent">
            <ActiveIcon className="h-3.5 w-3.5" /> {t(tab.zh, tab.en)}
          </p>
          <h2 className="serif text-3xl md:text-4xl leading-tight">{t(tab.zh, tab.en)}</h2>
          <p className="mt-4 text-foreground/80 leading-relaxed">{t(tab.zhIntro, tab.enIntro)}</p>
        </div>

        <ul className="divide-y divide-border/70">
          {tab.items.map((item, i) => (
            <li key={`${tab.key}-${i}`} className="py-8 first:pt-0">
              <div className="grid md:grid-cols-12 gap-6">
                <div className="md:col-span-2">
                  <p className="eyebrow text-accent">{String(i + 1).padStart(2, "0")}</p>
                  {item.category && <p className="text-xs uppercase tracking-widest text-stone-warm mt-2">{item.category}</p>}
                </div>
                <div className="md:col-span-10">
                  <h3 className="serif text-2xl md:text-[1.65rem] leading-snug">{item.title}</h3>
                  <p className="mt-3 text-foreground/80 leading-relaxed">{item.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                    {item.source && item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-accent hover:underline underline-offset-4"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>{item.source}</span>
                      </a>
                    )}
                    {item.extra?.map((e) => (
                      <a
                        key={e.url}
                        href={e.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-foreground/70 hover:text-accent"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>{e.label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </SiteShell>
  );
}

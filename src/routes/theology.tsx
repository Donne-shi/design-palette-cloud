import { createFileRoute } from "@tanstack/react-router";
import { SiteShell, PageHero } from "@/components/site/SiteShell";
import { useLang } from "@/lib/i18n";
import {
  BookOpen, Globe2, Cpu, Landmark, GraduationCap, Church, Users, Library, ExternalLink,
} from "lucide-react";

export const Route = createFileRoute("/theology")({
  head: () => ({
    meta: [
      { title: "Theology · MBI" },
      { name: "description", content: "Exploring biblical truth and Christian thought in dialogue with culture, education, and public life." },
      { property: "og:title", content: "Theology — MBI" },
      { property: "og:description", content: "Scripture, tradition, and today's world — with truth, grace, and wisdom." },
      { property: "og:url", content: "/theology" },
    ],
    links: [{ rel: "canonical", href: "/theology" }],
  }),
  component: TheologyPage,
});

type Section = {
  Icon: any;
  num: string;
  zh: string; en: string;
  zhIntro: string; enIntro: string;
  topics: { zh: string; en: string }[];
  resources: { name: string; url: string }[];
};

function TheologyPage() {
  const { t } = useLang();

  const sections: Section[] = [
    {
      Icon: BookOpen, num: "01",
      zh: "圣经神学与基督教教义", en: "Biblical Theology & Christian Doctrine",
      zhIntro: "透过圣经、历史教义与神学反思，探讨基督信仰的核心真理。",
      enIntro: "Exploring the core truths of the Christian faith through Scripture, historic doctrine, and theological reflection.",
      topics: [
        { zh: "福音", en: "The Gospel" },
        { zh: "恩典与救恩", en: "Grace & Salvation" },
        { zh: "神的国", en: "The Kingdom of God" },
        { zh: "三位一体", en: "The Trinity" },
        { zh: "教会论", en: "The Church" },
        { zh: "基督徒世界观", en: "Christian Worldview" },
        { zh: "真理·恩典·智慧（MBI 框架）", en: "Truth, Grace & Wisdom (MBI Framework)" },
      ],
      resources: [
        { name: "The Gospel Coalition — Doctrine", url: "https://www.thegospelcoalition.org/topics/" },
        { name: "Ligonier Ministries", url: "https://www.ligonier.org/" },
        { name: "Christianity Today", url: "https://www.christianitytoday.com/" },
      ],
    },
    {
      Icon: Globe2, num: "02",
      zh: "神学与当代文化", en: "Theology & Contemporary Culture",
      zhIntro: "反思圣经真理如何回应当代文化、社会与思想的挑战。",
      enIntro: "Reflecting on how biblical truth speaks to today's cultural, social, and intellectual challenges.",
      topics: [
        { zh: "福音与文化", en: "Gospel & Culture" },
        { zh: "媒体与传播", en: "Media & Communication" },
        { zh: "消费主义", en: "Consumerism" },
        { zh: "数字化生活", en: "Digital Life" },
        { zh: "娱乐", en: "Entertainment" },
        { zh: "人的身份", en: "Human Identity" },
        { zh: "信仰与社会", en: "Faith & Society" },
      ],
      resources: [
        { name: "John Stott — Gospel and Culture", url: "https://www.christianitytoday.com/1978/04/cornerstone-gospel-and-culture/" },
        { name: "First Things", url: "https://www.firstthings.com/" },
        { name: "Comment Magazine", url: "https://comment.org/" },
      ],
    },
    {
      Icon: Cpu, num: "03",
      zh: "人性、伦理与科技", en: "Humanity, Ethics & Technology",
      zhIntro: "从圣经视角探讨人的尊严、新兴科技与伦理议题。",
      enIntro: "Exploring human dignity, emerging technologies, and ethical questions from a biblical perspective.",
      topics: [
        { zh: "何为人？", en: "What Does It Mean to Be Human?" },
        { zh: "神的形象（Imago Dei）", en: "The Image of God (Imago Dei)" },
        { zh: "人工智能", en: "Artificial Intelligence" },
        { zh: "生命伦理", en: "Bioethics" },
        { zh: "人的尊严", en: "Human Dignity" },
        { zh: "生物科技", en: "Biotechnology" },
        { zh: "数字伦理", en: "Digital Ethics" },
      ],
      resources: [
        { name: "Lausanne — Christian Faith & Technology", url: "https://lausanne.org/executive-summary/christian-faith-and-technology" },
        { name: "Christianity Today — AI", url: "https://www.christianitytoday.com/topics/artificial-intelligence-ai/" },
        { name: "AI and Faith", url: "https://aiandfaith.org/" },
      ],
    },
    {
      Icon: Landmark, num: "04",
      zh: "教会与公共神学", en: "Church & Public Theology",
      zhIntro: "理解教会在公共生活中的见证与责任。",
      enIntro: "Understanding the Church's witness and responsibility in public life.",
      topics: [
        { zh: "教会与社会", en: "Church & Society" },
        { zh: "公共神学", en: "Public Theology" },
        { zh: "公义与怜悯", en: "Justice & Mercy" },
        { zh: "宗教自由", en: "Religious Freedom" },
        { zh: "基督徒公民身份", en: "Christian Citizenship" },
        { zh: "使命与公共见证", en: "Mission & Public Witness" },
        { zh: "信仰与政治", en: "Faith & Politics" },
      ],
      resources: [
        { name: "ERLC", url: "https://erlc.com/" },
        { name: "Gospel in Life", url: "https://gospelinlife.com/" },
        { name: "Center for Public Justice", url: "https://cpjustice.org/" },
      ],
    },
    {
      Icon: GraduationCap, num: "05",
      zh: "基督徒领导力与教育", en: "Christian Leadership & Education",
      zhIntro: "以圣经智慧、品格塑造与基督教教育培育忠心的领袖。",
      enIntro: "Developing faithful leaders through biblical wisdom, character formation, and Christian education.",
      topics: [
        { zh: "仆人式领导", en: "Servant Leadership" },
        { zh: "品格塑造", en: "Character Formation" },
        { zh: "基督教教育", en: "Christian Education" },
        { zh: "呼召与职业", en: "Calling & Vocation" },
        { zh: "基督教学校", en: "Christian Schools" },
        { zh: "高等教育", en: "Higher Education" },
        { zh: "师徒同行", en: "Mentoring" },
      ],
      resources: [
        { name: "ACSI", url: "https://www.acsi.org/" },
        { name: "CCCU", url: "https://www.cccu.org/" },
        { name: "Cardus Education", url: "https://www.cardus.ca/" },
      ],
    },
    {
      Icon: Church, num: "06",
      zh: "全球基督教", en: "Global Christianity",
      zhIntro: "认识全球教会的成长、多样性与共同使命。",
      enIntro: "Understanding the growth, diversity, and shared mission of the global Church.",
      topics: [
        { zh: "全球教会", en: "Global Church" },
        { zh: "普世宣教", en: "World Mission" },
        { zh: "南半球基督教", en: "Global South Christianity" },
        { zh: "基督教传统", en: "Christian Traditions" },
        { zh: "教会历史", en: "Church History" },
        { zh: "跨文化神学", en: "Cross-cultural Theology" },
        { zh: "世界基督教", en: "World Christianity" },
      ],
      resources: [
        { name: "Lausanne Movement", url: "https://lausanne.org/" },
        { name: "Center for the Study of Global Christianity", url: "https://www.gordonconwell.edu/center-for-global-christianity/" },
        { name: "Pew Research — Religion", url: "https://www.pewresearch.org/religion/" },
      ],
    },
    {
      Icon: Users, num: "07",
      zh: "基督徒思想家", en: "Christian Thinkers",
      zhIntro: "认识历世历代塑造神学、文化与公共生活的基督徒思想家。",
      enIntro: "Discover the lives and ideas of influential Christian thinkers who continue to shape theology, culture, and public life.",
      topics: [
        { zh: "奥古斯丁", en: "Augustine" },
        { zh: "马丁·路德", en: "Martin Luther" },
        { zh: "约翰·加尔文", en: "John Calvin" },
        { zh: "约翰·卫斯理", en: "John Wesley" },
        { zh: "C. S. 路易斯", en: "C. S. Lewis" },
        { zh: "约翰·斯托得", en: "John Stott" },
        { zh: "潘霍华", en: "Dietrich Bonhoeffer" },
        { zh: "葛培理", en: "Billy Graham" },
        { zh: "N. T. 赖特", en: "N. T. Wright" },
        { zh: "提摩太·凯勒", en: "Timothy Keller" },
      ],
      resources: [
        { name: "Biola — The Good Book Blog", url: "https://www.biola.edu/blogs/good-book-blog" },
        { name: "C. S. Lewis Institute", url: "https://www.cslewisinstitute.org/" },
        { name: "Britannica — Christianity", url: "https://www.britannica.com/topic/Christianity" },
      ],
    },
    {
      Icon: Library, num: "08",
      zh: "书籍与经典", en: "Books & Classics",
      zhIntro: "塑造世代信仰、神学、领导力与门徒训练的重要基督教书籍。",
      enIntro: "Essential Christian books that have shaped faith, theology, leadership, and discipleship across generations.",
      topics: [
        { zh: "Mere Christianity（返璞归真）", en: "Mere Christianity" },
        { zh: "Knowing God（认识神）", en: "Knowing God" },
        { zh: "Confessions（忏悔录）", en: "Confessions" },
        { zh: "The Cost of Discipleship（作门徒的代价）", en: "The Cost of Discipleship" },
        { zh: "Center Church（21 世纪教会成长学）", en: "Center Church" },
        { zh: "The Mission of God（上帝的宣教）", en: "The Mission of God" },
        { zh: "Pilgrim's Progress（天路历程）", en: "Pilgrim's Progress" },
        { zh: "Dominion（统治）", en: "Dominion" },
        { zh: "Christianity and Liberalism", en: "Christianity and Liberalism" },
        { zh: "Celebration of Discipline（属灵操练礼赞）", en: "Celebration of Discipline" },
      ],
      resources: [
        { name: "Crossway Books", url: "https://www.crossway.org/books/" },
        { name: "InterVarsity Press (IVP)", url: "https://www.ivpress.com/" },
        { name: "TGC — Book Reviews", url: "https://www.thegospelcoalition.org/reviews/" },
      ],
    },
  ];

  return (
    <SiteShell>
      <PageHero
        eyebrow="Theology"
        titleZh={t("在文化、教育与公共生活之中思考圣经真理。", "Biblical truth in dialogue with culture, education, and public life.")}
        titleEn=""
        lead={t(
          "MBI Theology 帮助读者透过圣经、基督教传统与关键神学思想反思今日世界，以真理、恩典与智慧回应时代的挑战。",
          "MBI Theology helps readers reflect on Scripture, Christian tradition, and key theological ideas in order to understand today's world with truth, grace, and wisdom."
        )}
      />

      <div className="container-prose py-20 space-y-20">
        {sections.map((s) => {
          const Icon = s.Icon;
          return (
            <section key={s.num} className="border-t border-border pt-10">
              <div className="grid md:grid-cols-12 gap-10">
                <div className="md:col-span-4">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-sm bg-accent/10 text-accent ring-1 ring-accent/30 shrink-0">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="eyebrow text-accent">{s.num}</p>
                      <h2 className="serif text-2xl md:text-3xl leading-tight mt-1">{t(s.zh, s.en)}</h2>
                    </div>
                  </div>
                </div>
                <div className="md:col-span-8">
                  <p className="text-foreground/80 leading-relaxed">{t(s.zhIntro, s.enIntro)}</p>

                  <p className="eyebrow mt-8 mb-3">{t("专题", "Topics")}</p>
                  <div className="flex flex-wrap gap-2">
                    {s.topics.map((tp) => (
                      <span key={tp.en} className="border border-border bg-card px-3 py-1.5 text-sm">
                        {t(tp.zh, tp.en)}
                      </span>
                    ))}
                  </div>

                  <p className="eyebrow mt-8 mb-3">{t("推荐资源", "Recommended resources")}</p>
                  <ul className="space-y-2">
                    {s.resources.map((r) => (
                      <li key={r.url}>
                        <a
                          href={r.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm text-foreground hover:text-accent"
                        >
                          <ExternalLink className="h-3.5 w-3.5 text-accent" />
                          <span className="underline underline-offset-4 decoration-accent/40">{r.name}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </SiteShell>
  );
}

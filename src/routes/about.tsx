import { createFileRoute } from "@tanstack/react-router";
import { SiteShell, PageHero } from "@/components/site/SiteShell";
import { useLang } from "@/lib/i18n";
import {
  Compass, Sparkles, MessagesSquare, HandHeart, Check, X as XIcon,
  Globe2, BookOpen, Users, Heart, Handshake, GraduationCap, Landmark, Mic, Waypoints,
} from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About · Multicultural Bridge Initiative" },
      { name: "description", content: "MBI — Truth, Grace, and Understanding in a Pluralistic Society. Building bridges across cultures, Christian traditions, and communities." },
      { property: "og:title", content: "About — MBI" },
      { property: "og:description", content: "Truth, Grace, and Understanding in a Pluralistic Society." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { t } = useLang();

  const focus = [
    { Icon: Globe2, zh: "跨文化教育与交流", en: "Cross-cultural Education & Exchange",
      zhDesc: "促进不同文化背景的人彼此学习、深入交流，建立真实而持久的连接。",
      enDesc: "Connecting people from diverse cultures through learning, dialogue, and meaningful relationships." },
    { Icon: GraduationCap, zh: "基督教教育与领导力发展", en: "Christian Education & Leadership Development",
      zhDesc: "装备教育工作者、教会领袖和下一代，以符合圣经原则的价值观回应时代挑战。",
      enDesc: "Equipping educators, ministry leaders, and the next generation to lead with biblical conviction, intellectual integrity, and cultural wisdom." },
    { Icon: Landmark, zh: "信仰与公共生活", en: "Faith & Public Life",
      zhDesc: "探讨基督教信仰如何回应当代社会、教育、文化、伦理及公共议题。",
      enDesc: "Exploring how the Christian faith speaks to today's cultural, ethical, educational, and social challenges." },
    { Icon: Handshake, zh: "全球基督教视角", en: "Global Christian Perspectives",
      zhDesc: "推动不同基督教传统之间的尊重与交流，在共同信仰的基础上促进理解与合作。",
      enDesc: "Encouraging respectful conversations among different Christian traditions while celebrating our shared commitment to Christ." },
    { Icon: Mic, zh: "教育论坛与人物访谈", en: "Educational Forums & Interviews",
      zhDesc: "邀请来自世界各地的学者、教育家、牧者及各领域实践者共同分享经验。",
      enDesc: "Hosting interviews, forums, and conversations with scholars, educators, pastors, and practitioners from around the world." },
    { Icon: Waypoints, zh: "文化理解与桥梁建设", en: "Cultural Understanding & Bridge Building",
      zhDesc: "促进不同文化、神学传统和社会群体之间的理解、尊重、和解与合作。",
      enDesc: "Promoting mutual respect, reconciliation, and cooperation across cultural, theological, and social differences." },
  ];

  const whatWeDo = [
    { zh: "举办教育论坛与公共对话", en: "Conduct educational forums and public conversations." },
    { zh: "出版人物访谈、文章与学习资源", en: "Publish interviews, articles, and learning resources." },
    { zh: "推动跨文化交流与国际合作", en: "Promote cross-cultural exchange and international partnerships." },
    { zh: "鼓励围绕当代议题的深入神学反思", en: "Encourage thoughtful theological reflection on contemporary issues." },
    { zh: "支持基督教教育与领袖培育", en: "Support Christian education and leadership development." },
    { zh: "制作连接圣经真理与日常生活的媒体内容", en: "Create media that connects biblical truth with everyday life and society." },
  ];

  const values = [
    { Icon: Compass, zh: "真理", en: "Truth", zhDesc: "扎根圣经，坚持真理，追求知识与智慧的诚实。", enDesc: "Rooted in Scripture and committed to intellectual integrity." },
    { Icon: Sparkles, zh: "恩典", en: "Grace", zhDesc: "以谦卑、尊重与爱心与人交流。", enDesc: "Speaking with humility, compassion, and love." },
    { Icon: BookOpen, zh: "智慧", en: "Wisdom", zhDesc: "将永恒的圣经原则应用于当代处境。", enDesc: "Applying biblical truth to contemporary life." },
    { Icon: MessagesSquare, zh: "对话", en: "Dialogue", zhDesc: "认真倾听，尊重不同观点，在交流中共同成长。", enDesc: "Listening carefully and engaging respectfully." },
    { Icon: Users, zh: "理解", en: "Understanding", zhDesc: "跨越文化与传统，建立信任与合作。", enDesc: "Learning across cultures and traditions." },
    { Icon: HandHeart, zh: "服事", en: "Service", zhDesc: "关怀家庭、教会与社会，促进公共福祉。", enDesc: "Contributing to the flourishing of families, churches, and communities." },
    { Icon: Handshake, zh: "合作", en: "Collaboration", zhDesc: "与不同文化、机构与领域的伙伴携手同行。", enDesc: "Working together for the common good across cultures and disciplines." },
  ];

  const support = [
    { zh: "福音中心", en: "Gospel-centered" },
    { zh: "跨文化理解", en: "Cross-cultural understanding" },
    { zh: "理性公共讨论", en: "Reasoned public discourse" },
    { zh: "宗教自由", en: "Religious liberty" },
    { zh: "家庭与社区", en: "Families and communities" },
    { zh: "全球教会合作", en: "Global church partnership" },
    { zh: "普通人的声音", en: "Voices of ordinary people" },
  ];
  const reject = [
    { zh: "极端民族主义", en: "Extreme nationalism" },
    { zh: "极端意识形态", en: "Ideological extremism" },
    { zh: "仇恨言论", en: "Hate speech" },
    { zh: "阴谋论传播", en: "Conspiracy theorizing" },
    { zh: "将福音工具化", en: "Weaponizing the Gospel" },
    { zh: "成功神学", en: "Prosperity gospel" },
  ];

  return (
    <SiteShell>
      <PageHero
        eyebrow="About MBI"
        titleZh={t("让福音成为文化之间的桥梁。", "Let the Gospel be a bridge between cultures.")}
        titleEn=""
        lead={t(
          "在多元社会中追求真理、恩典与理解。MBI 是一个正在发展的国际公益倡议，致力于通过教育、对话和跨文化交流，在不同文化、基督教传统和全球社群之间搭建桥梁。",
          "Truth, Grace, and Understanding in a Pluralistic Society. MBI is a growing international nonprofit initiative dedicated to building bridges across cultures, Christian traditions, and global communities through education, dialogue, and cross-cultural exchange."
        )}
      />

      {/* Intro */}
      <section className="container-prose py-20 grid md:grid-cols-12 gap-12">
        <div className="md:col-span-4">
          <p className="eyebrow mb-3">Introduction</p>
          <h2 className="serif text-3xl leading-tight">
            {t("在一个日益分化的世界，有意义的对话比任何时候都更加重要。", "In an increasingly divided world, meaningful conversation matters more than ever.")}
          </h2>
        </div>
        <div className="md:col-span-8 space-y-5 text-lg leading-relaxed text-foreground/85">
          <p>{t(
            "借着教育论坛、人物访谈、出版、文化交流和公共讨论，MBI 致力于营造一个能够彼此倾听、共同学习、谦卑交流的平台，以圣经真理、恩典和智慧回应当代社会所面对的重要议题。",
            "Through educational forums, interviews, publications, cultural exchange, and public conversations, MBI creates spaces where people can listen well, learn from one another, and engage difficult questions with humility, wisdom, and biblical faithfulness."
          )}</p>
        </div>
      </section>

      {/* Vision / Mission */}
      <section className="bg-secondary/40 border-y border-border/70 py-20">
        <div className="container-prose grid md:grid-cols-2 gap-12">
          <div>
            <p className="eyebrow mb-3">Our Vision</p>
            <h3 className="serif text-3xl leading-tight mb-4">{t("成为值得信赖的国际对话平台。", "A trusted international platform for dialogue.")}</h3>
            <p className="text-foreground/80 leading-relaxed">{t(
              "连接学者、教育工作者、教会领袖与社会各界人士，促进深度对话，增进彼此理解，并借着基督教智慧与跨文化合作，共同推动社会的健康发展与公共福祉。",
              "To become a trusted international platform where scholars, educators, ministry leaders, and communities engage in thoughtful dialogue, deepen mutual understanding, and contribute to the flourishing of society through Christian wisdom and cross-cultural collaboration."
            )}</p>
          </div>
          <div>
            <p className="eyebrow mb-3">Our Mission</p>
            <h3 className="serif text-3xl leading-tight mb-4">{t("在差异之间搭建桥梁。", "Building bridges across differences.")}</h3>
            <p className="text-foreground/80 leading-relaxed">{t(
              "通过教育、对话和彼此理解，在不同文化、基督教传统以及当代社会议题之间搭建桥梁。",
              "To build bridges across cultures, Christian traditions, and global communities through education, dialogue, and mutual understanding."
            )}</p>
          </div>
        </div>
      </section>

      {/* Focus areas */}
      <section className="container-prose py-24">
        <p className="eyebrow mb-3">Our Focus</p>
        <h2 className="serif text-4xl md:text-5xl mb-12">{t("我们关注的领域", "Where we focus")}</h2>
        <div className="grid md:grid-cols-2 gap-x-10 gap-y-10">
          {focus.map(({ Icon, ...f }) => (
            <div key={f.en} className="flex gap-5">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-accent/10 text-accent ring-1 ring-accent/30 shrink-0">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="serif text-xl">{t(f.zh, f.en)}</h3>
                <p className="mt-2 text-foreground/75 leading-relaxed">{t(f.zhDesc, f.enDesc)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What we do */}
      <section className="bg-secondary/40 border-y border-border/70 py-20">
        <div className="container-prose grid md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <p className="eyebrow mb-3">What We Do</p>
            <h2 className="serif text-3xl">{t("我们如何实践", "How we work in practice")}</h2>
          </div>
          <ul className="md:col-span-8 grid sm:grid-cols-2 gap-x-8 gap-y-5 text-foreground/85">
            {whatWeDo.map((m) => (
              <li key={m.en} className="border-t border-border pt-4 flex gap-3">
                <Check className="h-4 w-4 mt-1.5 text-accent shrink-0" />
                <p className="serif text-lg leading-snug">{t(m.zh, m.en)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What we believe / pull-quote */}
      <section className="container-prose py-24 text-center">
        <p className="eyebrow mb-4">What We Believe</p>
        <p className="max-w-2xl mx-auto text-foreground/80 leading-relaxed mb-10">
          {t(
            "差异并不一定导致分裂。真正的教育、真诚的对话与彼此理解，能够帮助来自不同背景的人以真理、恩典和谦卑彼此交流。",
            "Differences do not have to lead to division. Genuine education, respectful dialogue, and mutual understanding enable people from different backgrounds to engage one another with truth, grace, and humility."
          )}
        </p>
        <blockquote className="serif italic text-2xl md:text-3xl leading-snug text-foreground max-w-3xl mx-auto border-t border-b border-accent/40 py-8">
          &ldquo;{t("我们不寻求消除差异，而是努力在差异之间搭建桥梁。", "We do not seek to erase our differences; we seek to build bridges across them.")}&rdquo;
        </blockquote>
      </section>

      {/* Values */}
      <section className="bg-secondary/40 border-y border-border/70 py-20">
        <div className="container-prose">
          <p className="eyebrow mb-3">Our Values</p>
          <h2 className="serif text-4xl md:text-5xl mb-12">{t("我们的核心价值", "Our core values")}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ Icon, ...v }) => (
              <div key={v.en} className="bg-card border border-border p-6">
                <Icon className="h-6 w-6 text-accent mb-4" />
                <p className="serif text-2xl">{t(v.zh, v.en)}</p>
                <p className="mt-2 text-sm text-foreground/70 leading-relaxed">{t(v.zhDesc, v.enDesc)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial principles */}
      <section className="container-prose py-24">
        <p className="eyebrow mb-4">Editorial Principles</p>
        <h2 className="serif text-4xl mb-10">{t("内容原则", "What we publish")}</h2>
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="serif text-2xl mb-4 flex items-center gap-2"><Check className="h-5 w-5 text-accent" /> {t("我们支持", "We support")}</h3>
            <ul className="space-y-2 text-foreground/85">
              {support.map((x) => (
                <li key={x.en} className="flex gap-2"><Check className="h-4 w-4 mt-1 text-accent shrink-0" /><span>{t(x.zh, x.en)}</span></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="serif text-2xl mb-4 flex items-center gap-2"><XIcon className="h-5 w-5 text-stone-warm" /> {t("我们反对", "We reject")}</h3>
            <ul className="space-y-2 text-foreground/85">
              {reject.map((x) => (
                <li key={x.en} className="flex gap-2"><XIcon className="h-4 w-4 mt-1 text-stone-warm shrink-0" /><span>{t(x.zh, x.en)}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

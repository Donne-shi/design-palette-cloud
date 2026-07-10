import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell, PageHero } from "@/components/site/SiteShell";
import { useLang } from "@/lib/i18n";
import { Mail, Send, Heart, HandCoins, Building2, Clock, Users, Globe2, BookOpen, Newspaper, Compass, Library } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact · MBI" },
      { name: "description", content: "Start a conversation with MBI — submissions, partnerships, interviews, journal, and media inquiries." },
      { property: "og:title", content: "Contact — MBI" },
      { property: "og:description", content: "Every meaningful partnership begins with a conversation." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  subject: z.string().trim().max(200).optional(),
  message: z.string().trim().min(1, "Message is required").max(2000),
});

function ContactPage() {
  const { t } = useLang();
  const [sending, setSending] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData(e.target as HTMLFormElement);
    const parsed = schema.safeParse({
      name: fd.get("name") || "",
      email: fd.get("email") || "",
      subject: fd.get("subject") || "",
      message: fd.get("message") || "",
    });
    if (!parsed.success) { toast.error(parsed.error.issues[0].message); return; }
    setSending(true);
    const { error } = await supabase.from("contact_messages").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      subject: parsed.data.subject || null,
      message: parsed.data.message,
    });
    setSending(false);
    if (error) { toast.error(error.message); return; }
    toast.success(t("已收到您的留言，我们会尽快回复。", "Message received — we'll reply soon."));
    (e.target as HTMLFormElement).reset();
  };

  const collaboration = [
    { Icon: BookOpen, zh: "教育合作", en: "Educational partnerships" },
    { Icon: Compass, zh: "学术与神学对话", en: "Academic and theological dialogue" },
    { Icon: Users, zh: "访谈与嘉宾对话", en: "Interviews and guest conversations" },
    { Icon: Library, zh: "期刊投稿", en: "Journal submissions" },
    { Icon: Globe2, zh: "会议、论坛与演讲邀请", en: "Conferences, forums, and speaking invitations" },
    { Icon: Newspaper, zh: "媒体与出版合作", en: "Media and publishing collaborations" },
    { Icon: Globe2, zh: "跨文化项目", en: "Cross-cultural initiatives" },
    { Icon: Heart, zh: "非营利与事工伙伴关系", en: "Nonprofit and ministry partnerships" },
  ];

  return (
    <SiteShell>
      <PageHero
        eyebrow="Contact"
        titleZh={t("开启一次真诚的对话。", "Start a conversation.")}
        titleEn=""
        lead={t(
          "无论您有疑问、稿件、合作意向，或只是想与我们连接——我们都乐于聆听。有意义的关系始于用心的对话。",
          "Whether you have a question, an article to submit, a partnership idea, or simply wish to connect — we'd be delighted to hear from you. Meaningful relationships begin with thoughtful conversation."
        )}
      />

      {/* Get in touch */}
      <section className="container-prose py-20 grid md:grid-cols-12 gap-12">
        <div className="md:col-span-5 space-y-10">
          <div>
            <p className="eyebrow mb-2">Get in Touch</p>
            <h2 className="serif text-2xl mb-4">{t("综合咨询", "General inquiries")}</h2>
            <a href="mailto:INFO.BRIDGEAWAY@GMAIL.COM" className="serif text-xl flex items-center gap-2 hover:text-accent break-all">
              <Mail className="h-4 w-4 text-accent shrink-0" /> INFO.BRIDGEAWAY@GMAIL.COM
            </a>
            <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
              {t(
                "适用于综合咨询、合作、访谈、演讲邀请、媒体请求以及期刊投稿。",
                "For general inquiries, partnerships, interviews, speaking invitations, media requests, and Journal submissions."
              )}
            </p>
          </div>

          <div>
            <p className="eyebrow mb-2 flex items-center gap-2"><Clock className="h-3.5 w-3.5 text-accent" /> {t("回复时间", "Response time")}</p>
            <p className="serif text-lg">{t("1–3 个工作日内回复", "Within 1–3 business days")}</p>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
              {t(
                "如果您的咨询需要更多审阅或协调时间，我们会主动向您反馈后续进度。",
                "If your inquiry requires additional review or coordination, we'll keep you informed of next steps."
              )}
            </p>
          </div>

          <div>
            <p className="eyebrow mb-2">{t("办公方式", "How we work")}</p>
            <p className="serif text-lg">{t("远程协作 · Remote-first", "Remote-first collaboration")}</p>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
              {t(
                "MBI 是一个国际化的教育倡议，拥有分布式的编辑与项目团队。会议、访谈、编辑讨论与合作项目多以线上方式进行。",
                "MBI is an international educational initiative with a distributed editorial and project team. Meetings, interviews, editorial discussions, and collaborative projects are conducted online."
              )}
            </p>
          </div>
        </div>

        <form onSubmit={submit} className="md:col-span-7 space-y-5">
          <p className="eyebrow mb-1">Send Us a Message</p>
          <h2 className="serif text-2xl mb-4">{t("给我们留言", "Write to us")}</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            <label className="block">
              <span className="text-xs uppercase tracking-widest text-stone-warm">{t("姓名", "Name")}</span>
              <input name="name" required maxLength={100} className="mt-2 w-full bg-background border border-input px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-accent" />
            </label>
            <label className="block">
              <span className="text-xs uppercase tracking-widest text-stone-warm">Email</span>
              <input name="email" required type="email" maxLength={255} className="mt-2 w-full bg-background border border-input px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-accent" />
            </label>
          </div>
          <label className="block">
            <span className="text-xs uppercase tracking-widest text-stone-warm">{t("主题", "Subject")}</span>
            <input name="subject" maxLength={200} className="mt-2 w-full bg-background border border-input px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-accent" />
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-widest text-stone-warm">{t("留言", "Message")}</span>
            <textarea name="message" required rows={6} maxLength={2000} className="mt-2 w-full bg-background border border-input px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-accent resize-none" />
          </label>
          <button disabled={sending} className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 text-sm tracking-widest uppercase disabled:opacity-60">
            <Send className="h-4 w-4" /> {sending ? "…" : t("发送", "Send Message")}
          </button>
        </form>
      </section>

      {/* Work with us */}
      <section className="bg-secondary/40 border-y border-border/70 py-20">
        <div className="container-prose">
          <p className="eyebrow mb-3">Work With Us</p>
          <h2 className="serif text-4xl md:text-5xl mb-4">{t("与我们同工", "Partner with MBI")}</h2>
          <p className="max-w-2xl text-foreground/80 leading-relaxed">
            {t(
              "我们欢迎与使命相合的个人与机构建立对话。以下是常见的合作方向；即便您尚不确定，也欢迎直接与我们联系。",
              "We welcome conversations with individuals and organizations whose work aligns with MBI's mission. Areas of collaboration include — and if you're unsure whether your idea is a good fit, feel free to reach out."
            )}
          </p>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {collaboration.map(({ Icon, ...c }) => (
              <div key={c.en} className="bg-card border border-border p-5">
                <Icon className="h-5 w-5 text-accent mb-3" />
                <p className="serif text-lg leading-snug">{t(c.zh, c.en)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journal submissions */}
      <section className="container-prose py-20 grid md:grid-cols-12 gap-12">
        <div className="md:col-span-5">
          <p className="eyebrow mb-3">Journal Submissions</p>
          <h2 className="serif text-3xl md:text-4xl leading-tight">
            {t("为《MBI 期刊》撰稿", "Contribute to the MBI Journal")}
          </h2>
        </div>
        <div className="md:col-span-7 space-y-5 text-foreground/85 leading-relaxed">
          <p>{t(
            "我们欢迎围绕神学、教育、文化、领导力与公共生活的原创论文、反思、访谈、书评与思想文章，皆以圣经为根基。",
            "We welcome original essays, reflections, interviews, book reviews, and perspectives that engage theology, education, culture, leadership, and public life from a biblically grounded perspective."
          )}</p>
          <p>{t(
            "投稿前，请先阅读期刊页面上的《投稿指南》。",
            "Before submitting a manuscript, please review the Submission Guidelines on the Journal page."
          )}</p>
          <div className="flex flex-wrap gap-4 pt-2">
            <a href="mailto:INFO.BRIDGEAWAY@GMAIL.COM?subject=Journal%20Submission" className="inline-flex items-center gap-2 border border-accent text-accent px-5 py-2.5 text-sm uppercase tracking-widest hover:bg-accent hover:text-accent-foreground transition-colors">
              <Mail className="h-4 w-4" /> {t("编辑邮箱", "Editorial email")}
            </a>
            <Link to="/journal" className="inline-flex items-center gap-2 border border-border px-5 py-2.5 text-sm uppercase tracking-widest hover:border-accent hover:text-accent transition-colors">
              {t("前往期刊", "Visit the Journal")}
            </Link>
          </div>
        </div>
      </section>

      {/* Stay connected */}
      <section className="bg-secondary/40 border-y border-border/70 py-16">
        <div className="container-prose">
          <p className="eyebrow mb-3">Stay Connected</p>
          <h2 className="serif text-3xl mb-8">{t("持续关注 MBI 的工作", "Follow the work of MBI")}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <Link to="/journal" className="group border border-border bg-card p-5 hover:border-accent transition-colors">
              <Library className="h-5 w-5 text-accent mb-3" />
              <p className="serif text-lg group-hover:text-accent">{t("阅读期刊", "Read the Journal")}</p>
            </Link>
            <Link to="/news" className="group border border-border bg-card p-5 hover:border-accent transition-colors">
              <Newspaper className="h-5 w-5 text-accent mb-3" />
              <p className="serif text-lg group-hover:text-accent">{t("新闻与评论", "News & Commentary")}</p>
            </Link>
            <Link to="/theology" className="group border border-border bg-card p-5 hover:border-accent transition-colors">
              <BookOpen className="h-5 w-5 text-accent mb-3" />
              <p className="serif text-lg group-hover:text-accent">{t("神学", "Theology")}</p>
            </Link>
            <Link to="/resources" className="group border border-border bg-card p-5 hover:border-accent transition-colors">
              <Compass className="h-5 w-5 text-accent mb-3" />
              <p className="serif text-lg group-hover:text-accent">{t("资源", "Resources")}</p>
            </Link>
            <a href="#footer-subscribe" className="group border border-border bg-card p-5 hover:border-accent transition-colors">
              <Mail className="h-5 w-5 text-accent mb-3" />
              <p className="serif text-lg group-hover:text-accent">{t("订阅更新", "Subscribe for updates")}</p>
            </a>
          </div>
        </div>
      </section>

      {/* Closing pull-quote */}
      <section className="container-prose py-24 text-center">
        <p className="serif text-2xl md:text-3xl leading-snug max-w-3xl mx-auto">
          {t(
            "每一段有意义的合作，都始于一次对话。",
            "Every meaningful partnership begins with a conversation."
          )}
        </p>
        <p className="mt-6 text-foreground/80 max-w-2xl mx-auto leading-relaxed">
          {t(
            "无论您是学者、教育者、牧者、学生、记者、事工领袖，或是关心真诚对话的朋友——我们都乐于聆听。",
            "Whether you're a scholar, educator, pastor, student, journalist, ministry leader, or simply someone who cares about thoughtful dialogue, we'd be glad to hear from you."
          )}
        </p>
        <blockquote className="mt-10 serif italic text-2xl md:text-3xl leading-snug text-foreground max-w-3xl mx-auto border-t border-b border-accent/40 py-8">
          &ldquo;{t(
            "让我们在真理、恩典与理解中，继续搭建桥梁。",
            "Let's continue building bridges through truth, grace, and understanding."
          )}&rdquo;
        </blockquote>
      </section>

      {/* SUPPORT US / DONATE (preserved) */}
      <section className="bg-secondary/40 border-y border-border/70">
        <div className="container-prose py-20 md:py-24">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3 flex items-center gap-2"><Heart className="h-4 w-4 text-accent" /> {t("支持我们", "Support Us")}</p>
            <h2 className="serif text-4xl md:text-5xl leading-tight">
              {t("以奉献参与这项事工", "Partner with us through your giving")}
            </h2>
            <p className="mt-6 text-foreground/80 leading-relaxed">
              {t(
                "Multicultural Bridge Initiative 是一个以福音为中心的非营利事工。每一笔奉献都将用于内容创作、跨文化对话、活动与期刊出版。我们承诺所有奉献都将忠心、透明地使用。",
                "Multicultural Bridge Initiative is a Gospel-centered non-profit ministry. Every gift supports our editorial work, cross-cultural dialogue, events, and journal. We are committed to using all gifts faithfully and transparently."
              )}
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <div className="border border-border bg-card p-6">
              <HandCoins className="h-6 w-6 text-accent mb-4" />
              <h3 className="serif text-xl">{t("在线奉献", "Online Giving")}</h3>
              <p className="mt-3 text-sm text-foreground/70 leading-relaxed">
                {t("在线奉献通道正在筹备中，敬请期待。", "Our online giving portal is coming soon.")}
              </p>
              <p className="mt-4 text-xs uppercase tracking-widest text-accent">{t("即将上线", "Coming Soon")}</p>
            </div>

            <div className="border border-border bg-card p-6">
              <Building2 className="h-6 w-6 text-accent mb-4" />
              <h3 className="serif text-xl">{t("支票 / 银行转账", "Check / Bank Transfer")}</h3>
              <p className="mt-3 text-sm text-foreground/70 leading-relaxed">
                {t("如需以支票或银行转账方式奉献，请通过下方邮箱与我们联系，我们会发送详细信息。", "To give by check or bank transfer, please contact us by email and we'll send full instructions.")}
              </p>
              <a href="mailto:INFO.BRIDGEAWAY@GMAIL.COM?subject=Donation%20Inquiry" className="mt-4 inline-flex items-center gap-2 text-sm text-accent hover:underline">
                <Mail className="h-4 w-4" /> INFO.BRIDGEAWAY@GMAIL.COM
              </a>
            </div>

            <div className="border border-border bg-card p-6">
              <Heart className="h-6 w-6 text-accent mb-4" />
              <h3 className="serif text-xl">{t("代祷支持", "Pray With Us")}</h3>
              <p className="mt-3 text-sm text-foreground/70 leading-relaxed">
                {t("我们最看重的支持，是您持续的代祷。愿主使用这事工，服事祂的众教会。", "The support we value most is your prayer. May the Lord use this ministry to serve His church.")}
              </p>
            </div>
          </div>

          <p className="mt-8 text-xs text-muted-foreground">
            {t(
              "* 我们正在申请美国 501(c)(3) 非营利身份；获得批准后，美国纳税人的奉献可享受税务抵扣。",
              "* We are in the process of applying for U.S. 501(c)(3) status; once approved, gifts from U.S. taxpayers will be tax-deductible."
            )}
          </p>
        </div>
      </section>
    </SiteShell>
  );
}

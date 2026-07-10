import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell, PageHero } from "@/components/site/SiteShell";
import { useLang } from "@/lib/i18n";
import { ArrowRight, Mic, Users, Sparkles } from "lucide-react";

export const Route = createFileRoute("/cultural-exchange")({
  head: () => ({
    meta: [
      { title: "Conversations & Events · MBI" },
      { name: "description", content: "Interviews, educational forums, and cross-cultural dialogue hosted by MBI." },
      { property: "og:title", content: "Conversations & Events — MBI" },
      { property: "og:description", content: "Bringing people together through interviews, educational forums, and cross-cultural dialogue." },
      { property: "og:url", content: "/cultural-exchange" },
    ],
    links: [{ rel: "canonical", href: "/cultural-exchange" }],
  }),
  component: ExchangePage,
});

function ExchangePage() {
  const { t } = useLang();
  return (
    <SiteShell>
      <PageHero
        eyebrow="Conversations & Events"
        titleZh={t("对话与活动", "Conversations & Events")}
        titleEn=""
        lead={t(
          "通过访谈、教育论坛与跨文化对话，将人们联结在一起。",
          "Bringing people together through interviews, educational forums, and cross-cultural dialogue."
        )}
      />
      <section className="container-prose py-20 grid md:grid-cols-3 gap-8">
        <div className="border border-border p-6">
          <Mic className="h-5 w-5 text-accent mb-3" />
          <p className="eyebrow mb-2">Featured Interview</p>
          <p className="serif text-lg leading-snug">{t(
            "与参与 MBI 对谈的学者、教育者与事工领袖相见。",
            "Meet the scholars, educators, and ministry leaders joining MBI conversations."
          )}</p>
        </div>
        <div className="border border-border p-6">
          <Users className="h-5 w-5 text-accent mb-3" />
          <p className="eyebrow mb-2">Educational Forums</p>
          <p className="serif text-lg leading-snug">{t(
            "公共讨论与学习活动正在筹备之中。",
            "Public discussions and learning events are currently in development."
          )}</p>
        </div>
        <div className="border border-border p-6">
          <Sparkles className="h-5 w-5 text-accent mb-3" />
          <p className="eyebrow mb-2">Upcoming Initiatives</p>
          <p className="serif text-lg leading-snug">{t(
            "新的访谈、论坛与合作项目即将公布。",
            "New interviews, forums, and collaborative projects will be announced soon."
          )}</p>
        </div>
      </section>
      <section className="container-prose pb-32 text-center">
        <Link to="/events" className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 text-sm uppercase tracking-widest">
          {t("探索活动", "Explore Events")} <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </SiteShell>
  );
}

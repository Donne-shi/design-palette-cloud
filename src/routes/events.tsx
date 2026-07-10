import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { SiteShell, PageHero } from "@/components/site/SiteShell";
import { listPublishedEvents, type PublicEvent } from "@/lib/content.functions";
import { useLang } from "@/lib/i18n";
import { pickLocalized } from "@/lib/pickLocalized";
import { CalendarDays, MapPin } from "lucide-react";

const SITE = "https://bridgeaway.org";

export const Route = createFileRoute("/events")({
  loader: () => listPublishedEvents(),
  head: () => ({
    meta: [
      { title: "Events · MBI" },
      { name: "description", content: "Talks, dialogues, and seminars hosted by the Multicultural Bridge Initiative." },
      { property: "og:title", content: "Events — MBI" },
      { property: "og:description", content: "Talks, dialogues, and gatherings hosted by MBI." },
      { property: "og:url", content: `${SITE}/events` },
    ],
    links: [{ rel: "canonical", href: `${SITE}/events` }],
  }),
  errorComponent: ErrorView,
  component: EventsPage,
});

function EventsPage() {
  const events = Route.useLoaderData() as PublicEvent[];
  const { t, lang } = useLang();
  const now = Date.now();
  const upcoming = events.filter((e) => new Date(e.start_at).getTime() >= now);
  const past = events.filter((e) => new Date(e.start_at).getTime() < now);

  return (
    <SiteShell>
      <PageHero
        eyebrow="Events"
        titleZh={t("讲座、论坛与跨文化聚会", "Forums, lectures, and cross-cultural gatherings")}
        titleEn=""
        lead={t(
          "MBI 通过论坛、讲座、专题研讨、工作坊、访谈与跨文化聚会将人们联结在一起。",
          "MBI brings people together through forums, lectures, panel discussions, workshops, interviews, and cross-cultural gatherings that encourage thoughtful learning and meaningful dialogue."
        )}
      />

      <section className="container-prose py-20 grid md:grid-cols-12 gap-12">
        <div className="md:col-span-7 space-y-6 text-foreground/85 leading-relaxed">
          <p>{t(
            "我们的活动为学者、教育者、事工领袖、学生与社群创造机会，以合乎圣经的智慧、彼此尊重与全球视野，探讨重要议题。",
            "Our events create opportunities for scholars, educators, ministry leaders, students, and communities to engage important issues with biblical wisdom, mutual respect, and a global perspective."
          )}</p>
          <p>{t(
            "无论线上或线下，每一场活动都致力于促进理解、加深关系，激励我们以信实的态度回应今日的文化、教育与公共挑战。",
            "Whether online or in person, each event is designed to foster understanding, strengthen relationships, and inspire faithful engagement with today's cultural, educational, and public challenges."
          )}</p>
        </div>
        <div className="md:col-span-5">
          <p className="eyebrow mb-3">What We're Building</p>
          <h2 className="serif text-2xl mb-4">{t("我们正在构建", "A platform for education, dialogue, and cross-cultural understanding")}</h2>
          <p className="text-foreground/80 leading-relaxed mb-5">
            {t(
              "MBI 正在通过以下方式，构建一个教育、对话与跨文化理解的平台：",
              "MBI is building a platform for education, dialogue, and cross-cultural understanding through:"
            )}
          </p>
          <ul className="space-y-2 serif text-lg">
            <li>· {t("学术访谈", "Scholarly interviews")}</li>
            <li>· {t("公共论坛", "Public forums")}</li>
            <li>· {t("教育型研讨会", "Educational conferences")}</li>
            <li>· {t("领袖培育项目", "Leadership development initiatives")}</li>
            <li>· {t("跨文化交流项目", "Cross-cultural exchange programs")}</li>
          </ul>
          <p className="mt-5 text-sm text-stone-warm italic">
            {t(
              "我们仍处于早期阶段，新的项目将陆续推出。",
              "We are in the early stages of development, with new initiatives being added regularly."
            )}
          </p>
        </div>
      </section>

      <section className="container-prose pb-20">
        <h2 className="serif text-2xl mb-8">{t("即将举办", "Upcoming")}</h2>
        {upcoming.length === 0 ? (
          <p className="text-muted-foreground">{t("暂无活动安排，敬请期待。", "No upcoming events yet — check back soon.")}</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-x-8 gap-y-12">
            {upcoming.map((e) => <EventCard key={e.id} e={e} lang={lang} />)}
          </div>
        )}

        {past.length > 0 && (
          <>
            <h2 className="serif text-2xl mt-20 mb-8 text-stone-warm">{t("往期活动", "Past events")}</h2>
            <div className="grid md:grid-cols-3 gap-x-8 gap-y-10">
              {past.map((e) => <EventCard key={e.id} e={e} lang={lang} compact />)}
            </div>
          </>
        )}
      </section>
    </SiteShell>
  );
}

function EventCard({ e, lang, compact }: { e: PublicEvent; lang: "zh" | "en" | "es"; compact?: boolean }) {
  const title = pickLocalized(lang, { zh: e.title_zh, en: e.title_en, es: e.title_es });
  const when = new Date(e.start_at).toLocaleString();
  return (
    <Link to="/events/$id" params={{ id: e.id }} className="group block">
      {e.cover_url && (
        <div className={`overflow-hidden bg-muted ${compact ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
          <img src={e.cover_url} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
        </div>
      )}
      <p className="eyebrow mt-5 inline-flex items-center gap-3">
        <span className="inline-flex items-center gap-1"><CalendarDays className="h-3 w-3 text-accent" />{when}</span>
        {e.location && <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3 text-accent" />{e.location}</span>}
      </p>
      <h3 className={`serif mt-2 leading-snug ${compact ? "text-lg" : "text-2xl"}`}>{title}</h3>
    </Link>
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

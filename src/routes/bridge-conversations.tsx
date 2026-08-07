import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/bridge-conversations")({
  head: () => ({
    meta: [
      { title: "Bridge Conversations · Multicultural Bridge Initiative" },
      { name: "description", content: "Conversations across cultures, Christian traditions, and contemporary issues — interviews from the Multicultural Bridge Initiative." },
      { property: "og:title", content: "Bridge Conversations · MBI" },
      { property: "og:description", content: "Conversations across cultures, Christian traditions, and contemporary issues." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BridgeConversations,
});

function BridgeConversations() {
  const { t } = useLang();
  return (
    <SiteShell>
      <section className="container-prose py-24 md:py-32">
        <p className="eyebrow mb-4 text-accent">Bridge Conversations</p>
        <h1 className="serif text-5xl md:text-6xl leading-tight max-w-3xl">
          {t("桥梁对话", "Bridge Conversations")}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-foreground/80 leading-relaxed">
          {t(
            "跨越文化、基督教传统与当代议题的对话。内容即将上线。",
            "Conversations across cultures, Christian traditions, and contemporary issues. Content coming soon."
          )}
        </p>
      </section>
    </SiteShell>
  );
}

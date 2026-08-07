import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Ornament } from "./Brand";
import logoAsset from "@/assets/mbi-logo.png.asset.json";
import { Mail, MapPin, Send, Github, Twitter, Youtube, Rss } from "lucide-react";

export function Footer() {
  const { t, lang } = useLang();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    const { error } = await supabase.from("subscribers").insert({ email, language: lang });
    setLoading(false);
    if (error) {
      if (error.code === "23505") toast.success(t("您已订阅，谢谢！", "You're already subscribed, thank you!"));
      else toast.error(t("订阅失败，请稍后再试。", "Subscription failed, please try again."));
      return;
    }
    setEmail("");
    toast.success(t("订阅成功！感谢您的支持。", "Subscribed. Thank you!"));
  };

  return (
    <footer className="mt-24 border-t border-border/70 bg-secondary/40">
      <div className="container-prose pt-16 pb-12 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3 text-accent">
            <img src={logoAsset.url} alt="Multicultural Bridge Initiative" width={44} height={44} className="h-11 w-auto" />
            <Ornament className="hidden sm:flex" />
          </div>
          <p className="eyebrow mt-6 text-accent">Truth · Grace · Understanding</p>
          <p className="serif text-2xl leading-snug text-foreground max-w-md mt-4">
            {t(
              "以教育、对话与相互理解，跨越文化、基督教传统与当代议题，搭建桥梁。",
              "Building bridges across cultures, Christian traditions, and contemporary issues through education, dialogue, and mutual understanding."
            )}
          </p>
          <blockquote className="mt-6 serif italic text-base text-foreground/80 border-l-2 border-accent/60 pl-4 max-w-md">
            &ldquo;{t(
              "我们并非要抹去彼此的差异，而是要在差异之上搭建桥梁。",
              "We do not seek to erase our differences, but to build bridges across them."
            )}&rdquo;
          </blockquote>
          <Link to="/about" className="mt-6 inline-flex items-center gap-2 text-sm uppercase tracking-widest text-accent hover:underline">
            {t("了解 MBI", "Learn More About MBI")} →
          </Link>
          <div className="mt-8 flex items-center gap-4 text-stone-warm">
            <a aria-label="Email" href="mailto:INFO.BRIDGEAWAY@GMAIL.COM" className="hover:text-accent transition-colors"><Mail className="h-4 w-4" /></a>
            <a aria-label="X" href="https://x.com/Bridgeaway" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors"><Twitter className="h-4 w-4" /></a>
            <a aria-label="Facebook" href="https://www.facebook.com/profile.php?id=61592851834887" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors"><Facebook className="h-4 w-4" /></a>
            <a aria-label="YouTube" href="https://youtube.com/@bridgeaway2026" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors"><Youtube className="h-4 w-4" /></a>

          </div>
        </div>

        <div className="md:col-span-3 text-sm">
          <p className="eyebrow mb-4">{t("导航", "Sitemap")}</p>
          <ul className="space-y-2 text-foreground/80">
            <li><Link to="/about" className="link-underline">{t("关于我们", "About")}</Link></li>
            <li><Link to="/journal" className="link-underline">{t("MBI 期刊", "MBI Journal")}</Link></li>
            <li><Link to="/theology" className="link-underline">{t("神学论坛", "Theology Forum")}</Link></li>
            <li><Link to="/resources" className="link-underline">{t("资源中心", "Resources")}</Link></li>
            <li><Link to="/contact" className="link-underline">{t("联系我们", "Contact")}</Link></li>
          </ul>
          <p className="mt-6 text-xs text-stone-warm flex items-center gap-1.5">
            <MapPin className="h-3 w-3" /> Pasadena, CA
          </p>
        </div>

        <div className="md:col-span-4">
          <p className="eyebrow mb-4">{t("保持联系", "Stay Connected")}</p>
          <p className="text-sm text-muted-foreground mb-4">
            {t(
              "接收新文章、访谈、教育资源、活动以及 MBI 期刊新一期的更新。",
              "Receive updates on new articles, interviews, educational resources, events, and future issues of the MBI Journal."
            )}
          </p>
          <form id="footer-subscribe" onSubmit={subscribe} className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 bg-background border border-input px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent"
            />
            <button
              disabled={loading}
              className="inline-flex items-center justify-center gap-1.5 bg-accent text-accent-foreground px-4 py-2 text-sm tracking-wider uppercase hover:bg-accent/90 disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" /> {loading ? "…" : t("订阅", "Subscribe")}
            </button>
          </form>
          <p className="mt-3 text-xs text-muted-foreground">
            {t(
              "您的邮箱仅用于 MBI 更新，可随时退订。",
              "Your email will only be used for MBI updates. You may unsubscribe at any time."
            )}
          </p>
        </div>
      </div>
      <div className="border-t border-border/70">
        <div className="container-prose py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Multicultural Bridge Initiative. All rights reserved.</p>
          <p className="flex items-center gap-4">
            <Link to="/admin" className="hover:text-accent">{t("后台", "Admin")}</Link>
            <span>Truth · Grace · Dialogue · Service · Hope</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

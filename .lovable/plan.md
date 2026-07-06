## Content organization

The four documents map cleanly to four existing routes. Default site language is already `en`, so all copy will be authored in English first, with Chinese preserved as the secondary translation via the existing `t("en", "zh")` pattern (note: current `t()` signature in the codebase is `t(zh, en)` — I'll flip usage so English is the primary string).

### 1. About — `src/routes/about.tsx`
Rebuild from `About_US-MBI.docx`:
- Hero tagline: *"Let the Gospel be a bridge between cultures."*
- Subtitle: *Truth, Grace, and Understanding in a Pluralistic Society*
- Intro paragraphs (2)
- **Our Vision** / **Our Mission** blocks
- **Our Focus** — 6 areas (Cross-cultural Education & Exchange, Christian Education & Leadership, Faith & Public Life, Global Christian Perspectives, Educational Forums & Interviews, Cultural Understanding & Bridge Building)
- **What We Do** — 6-item list
- **What We Believe** — pull-quote: *"We do not seek to erase our differences; we seek to build bridges across them."*
- **Our Values** — 7 values (Truth, Grace, Wisdom, Dialogue, Understanding, Service, Collaboration)
- **Editorial Principles** — two-column We Support / We Reject

### 2. Contact — `src/routes/contact.tsx`
Extend existing page with document content while keeping the current form and Support Us / donation section untouched:
- Reword hero + intro to *"Start a Conversation"* copy
- Add **Work With Us** section — 8 collaboration areas as a grid
- Keep existing form (form copy refreshed: Name / Email / Subject / Message / Send Message)
- Add **Journal Submissions** section with editorial email link
- Add **Stay Connected** links to Journal, News & Commentary, Theology, Resources
- Closing pull-quote: *"Let's continue building bridges through truth, grace, and understanding."*
- Preserve the existing Support Us / donation block as-is (open-question of Stripe/PayPal remains)

### 3. Theology — `src/routes/theology.tsx`
Full rewrite from `Theology.docx`. Replace the current "Open Debates" layout with an 8-section reading-room structure:
1. Biblical Theology & Christian Doctrine
2. Theology & Contemporary Culture
3. Humanity, Ethics & Technology
4. Church & Public Theology
5. Christian Leadership & Education
6. Global Christianity
7. Christian Thinkers (10 featured names)
8. Books & Classics (10 titles)

Each section: intro line + topic chips + 3 recommended external resources (labeled links opening in a new tab).

### 4. News & Commentary — new route
Rename the current "News" button to **News & Commentary** and build a tabbed section route at `/news` (or new `/news-commentary`). Six horizontal tabs, click-to-reveal, per the doc:
- **Latest News** — 10 curated stories with category tags and source links
- **Public Commentary** — table of commentary pieces with source (Christianity Today, TGC, etc.)
- **Interviews** — Tim Keller, Keller/Piper/Carson, Rebecca McLaughlin, etc. with YouTube + official links
- **Culture & Society** — Christian Humanism, Lausanne tech paper, Stott on culture, First Things, etc.
- **Faith & Public Life** — TGC public faith, Gospel in Life politics, Faith & Public Life essays
- **Education & Leadership** — CCCU, ACSI Leadership U, Duke Divinity, CEN Australia

Header nav label update: `News` → `News & Commentary` in `src/components/site/Header.tsx`.

### Language handling

Default is English. I'll author all new content with English as the primary string in `t("English", "中文")` (swapped from the current `t(zh, en)` pattern used elsewhere). No admin-side DB writes needed — this is static route copy. The existing per-user language switcher will still toggle Chinese fallbacks where provided; sections without Chinese translation will simply show English in both modes.

### Out of scope for this pass
- Stripe/PayPal donation button (still awaiting your direction from the previous turn)
- New database tables — all content is static in-route
- Backend admin editing for these pages

## Technical details

- Files to edit: `src/routes/about.tsx`, `src/routes/contact.tsx`, `src/routes/theology.tsx`, `src/components/site/Header.tsx`
- Files to create: `src/routes/news-commentary.tsx` (or replace `src/routes/news.index.tsx` content — I'll replace `news.index.tsx` and keep `/news` URL to preserve links)
- All external links use `target="_blank" rel="noopener noreferrer"`
- Tabs on News & Commentary use local `useState` (no router state) for speed
- Keep the existing `SiteShell` / `PageHero` / typography tokens — no new design primitives

Confirm and I'll implement all four in one pass.
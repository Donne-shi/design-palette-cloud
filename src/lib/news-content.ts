export type NewsItem = {
  title: string;
  category?: string;
  summary: string;
  source?: string;
  url?: string;
  extra?: { label: string; url: string }[];
};

// Curated Latest News — ordered newest first. Homepage shows the top few.
export const latestNews: NewsItem[] = [
  {
    title: "Catholic Bishops Hold Border Mass Calling for Humane Immigration Policies",
    category: "Church & Society",
    summary:
      "Over 100 Catholic bishops gathered at the U.S.–Mexico border to celebrate Mass and call for more humane treatment of migrants — emphasizing human dignity, pastoral care, and the Christian responsibility to care for strangers.",
    source: "Reuters",
    url: "https://www.reuters.com/world/americas/catholic-bishops-call-humane-treatment-migrants-during-us-mexico-border-mass-2026-06-27/",
  },
  {
    title: "Christianity and America at 250: Looking Back, Looking Forward",
    category: "Faith & Culture",
    summary:
      "As the United States marks its 250th anniversary, Christian scholars are asking how the Church can faithfully serve society in the generations ahead — rather than debating whether America is a \"Christian nation.\"",
    source: "Desiring God",
    url: "https://www.desiringgod.org/articles/250-years-of-faith",
  },
  {
    title: "Religion Remains Visible on the World Cup Stage",
    category: "Faith & Culture",
    summary:
      "The 2026 FIFA World Cup has once again highlighted the public expression of faith, prompting renewed conversations about religion, identity, and faith in global sports.",
    source: "The Christian Century",
    url: "https://www.christiancentury.org/news/prayer-circles-sujood-religion-all-over-2026-world-cup",
  },
  {
    title: "Christians Killed in Renewed Violence in the Democratic Republic of Congo",
    category: "Global Christianity",
    summary:
      "At least 24 more Christians were reportedly killed in eastern DRC by the Allied Democratic Forces (ADF), underscoring the continuing challenges facing many Christian communities under persecution.",
    source: "International Christian Concern",
    url: "https://persecution.org/2026/06/05/days-after-massacre-adf-kills-24-more-christians/",
  },
  {
    title: "The Future of Global Christianity Depends on the Next Generation",
    category: "Global Mission",
    summary:
      "Christian leaders emphasize that the future of global Christianity will be shaped by how effectively churches disciple children and young people, even as billions still have limited access to the Gospel.",
    source: "Christian Daily",
    url: "https://www.christiandaily.com/news/the-future-of-christianity-as-a-worldwide-movement-lies-with-today-s-children",
  },
  {
    title: "Southern Baptist Leaders Release Statement on AI in Christian Ministry",
    category: "Church & Technology",
    summary:
      "SBC leaders and Lifeway Christian Resources released the \"Brentwood Statement on AI and Christian Ministry,\" offering biblical principles for pastors as churches explore the opportunities and challenges of AI.",
    source: "Baptist Press",
    url: "https://www.baptistpress.com/resource-library/news/lifeway-sbc-leaders-respond-to-research-findings-with-ai-in-christian-ministry-statement/",
  },
  {
    title: "Archbishop Calls for a Christian Vision of Artificial Intelligence",
    category: "Faith & Public Life",
    summary:
      "In a debate before the UK House of Lords, the Archbishop of Canterbury urged Christians to shape the future of AI around a biblical understanding of human dignity — technology should serve humanity, not redefine it.",
    source: "Church in Parliament",
    url: "https://churchinparliament.org/2026/06/05/archbishop-of-canterbury-leads-debate-on-impact-of-ai-on-human-relationships/",
  },
  {
    title: "Church Leaders Highlight AI's Impact on Education and Young People",
    category: "Christian Education",
    summary:
      "The Bishop of Portsmouth called on educators, churches, and policymakers to work together as AI transforms education — helping young people cultivate wisdom, discernment, and moral responsibility.",
    source: "Church in Parliament",
    url: "https://churchinparliament.org/2026/06/05/bishop-of-portsmouth-raises-impact-on-education-and-young-people-during-debate-on-ai/",
  },
  {
    title: "Pope Encourages Catholic Universities to Pursue Truth and Form Christian Leaders",
    category: "Higher Education",
    summary:
      "Addressing leaders of Catholic colleges and universities in the United States, Pope Leo XIV emphasized that Christian higher education should cultivate both academic excellence and deep commitment to Christ.",
    source: "Vatican News",
    url: "https://www.vaticannews.va/en/pope/news/2026-06/pope-leo-association-of-catholic-colleges-and-universities-usa.html",
  },
  {
    title: "Global Persecution of Christians Reaches Record Levels",
    category: "Global Christianity",
    summary:
      "Open Doors' 2026 World Watch List reports that approximately 388 million Christians worldwide now experience high levels of persecution or discrimination — calling the global Church to prayer, advocacy, and practical support.",
    source: "Vatican News",
    url: "https://www.vaticannews.va/en/church/news/2026-01/open-doors-world-watch-list-2026-report-christians-persecuted.html",
  },
];

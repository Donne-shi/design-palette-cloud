export type NewsItem = {
  title: string;
  category?: string;
  summary: string;
  source?: string;
  url?: string;
  extra?: { label: string; url: string }[];
  /** Points to the verbatim supplied Faith & Public Life document. */
  fullTextId?: number;
};

// Existing public-life articles and earlier news retained from the prior update.
const existingNews: NewsItem[] = [
  {
    title: "Is Politics Driving Gen Z Away from Church?",
    category: "Faith & Public Life",
    summary:
      "A Billy Graham Center Research Institute study of 2,365 young American adults found that 48% say Christians' support for Donald Trump has made them less likely to attend church. The researchers stop short of calling politics the main driver of disengagement — but the findings raise a sharper question: what happens when the gospel becomes hard to distinguish from a political tribe?",
    source: "Christian Today",
    url: "https://www.christiantoday.com/news/is-politics-driving-gen-z-away-from-church-new-study-raises-questions",
    fullTextId: 1,
  },
  {
    title: "Lord Biggar: Rise of Christian Nationalism May Reflect 'Spiritual Hunger'",
    category: "Faith & Public Life",
    summary:
      "Oxford theologian Lord Nigel Biggar argues that Christian nationalism in the U.S. and Britain may partly express a genuine spiritual hunger — identity, belonging, meaning. He does not endorse it: nations are never sacred, and Christian public engagement requires humility rather than the certainty of possessing the whole truth.",
    source: "Christian Today",
    url: "https://www.christiantoday.com/news/lord-biggar-rise-of-christian-nationalism-may-reflect-spiritual-hunger",
    fullTextId: 2,
  },
  {
    title: "July 4, 1776: The Founding of a Christian Nation?",
    category: "Faith & Public Life",
    summary:
      "As America marks 250 years since the Declaration of Independence, historian Martyn Whittock revisits the most contested question in American religious history. The answer is more complicated than either political side allows — and it forces a distinction between Christian influence on a society and Christian control of a state.",
    source: "Christian Today",
    url: "https://www.christiantoday.com/news/july-4-1776-the-founding-of-a-christian-nation",
    fullTextId: 3,
  },
  {
    title: "Where Have All the Christian World Leaders Gone?",
    category: "Faith & Public Life",
    summary:
      "George Pitcher observes that Christian faith is no longer a default framework among Western political leaders, and asks what societies lose when a moral vocabulary of dignity, justice, and care for the vulnerable fades from public leadership — while Christianity continues to grow across the Global South.",
    source: "Premier Christianity",
    url: "https://www.premierchristianity.com/opinion/where-have-all-the-christian-world-leaders-gone/19641.article",
    fullTextId: 4,
  },
  {
    title: "What Does Jesus Have to Do with Christian Nationalism?",
    category: "Faith & Public Life",
    summary:
      "Brian Stiller distinguishes between wanting Christian values to shape society and using state power to enforce a Christian vision. With religious nationalisms rising worldwide, the question is not whether Christians should have public influence, but what kind of influence reflects the character and way of Jesus.",
    source: "World Evangelical Alliance",
    url: "https://worldea.org/what-does-jesus-have-to-do-with-christian-nationalism/",
    fullTextId: 5,
  },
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

// Keep the five approved Faith & Public Life articles on the homepage and in
// the corresponding News & Commentary tab.
export const faithPublicLife: NewsItem[] = existingNews.slice(0, 5);

// Earlier entries remain available from the homepage's Read More control.
export const archivedHomepageNews: NewsItem[] = existingNews.slice(5);

// Latest News — supplied in “Latest News --uptodate.docx”, newest first.
export const latestNews: NewsItem[] = [
  {
    title: "Hispanic Pentecostal Leaders Urge Immigration Protections",
    category: "Church & Society",
    summary:
      "Hispanic Pentecostal pastors are speaking out for immigration protections as thousands of Salvadorans face the loss of legal status in the United States — showing how immigrant churches are becoming an important voice in debates over immigration, justice, and Christian responsibility.",
    source: "Christianity Today",
    url: "https://www.christianitytoday.com/news/",
  },
  {
    title: "Most Pastors Worry AI Could Misinterpret Scripture",
    category: "Faith & Technology",
    summary:
      "A new Barna study finds that 94% of Protestant pastors worry artificial intelligence could misinterpret the Bible, raising broader questions about how churches should use AI while preserving theological judgment and the authority of Scripture.",
    source: "Bible Gateway",
    url: "https://www.biblegateway.com/learn/news/september-2026-bible-news/",
  },
  {
    title: "Christian Churches Turn Attention to Creation and Climate Challenges",
    category: "Church & Society",
    summary:
      "Christian communities around the world have begun the annual Season of Creation, centered this year on “Living Water.” Churches are connecting Christian responsibility for creation with the impact of floods, droughts, and other climate challenges affecting communities worldwide.",
    source: "Anglican Communion News Service",
    url: "https://anglicannews.org/news/2026/09/season-of-creation-focuses-on-theme-of-%E2%80%98living-water%E2%80%99%2C-as-floods-and-droughts-batter-communities-around-the-world.aspx",
  },
  {
    title: "Asian Churches Enter a New Phase of Synodal Cooperation",
    category: "Global Christianity",
    summary:
      "Catholic leaders from 21 Asian countries gathered in Thailand to discuss how the global synodal process can move from consultation toward implementation in everyday Church life — emphasizing listening, cooperation, and building bridges between churches and communities.",
    source: "LiCAS.news",
    url: "https://www.licas.news/2026/09/07/asian-synodal-teams-urged-to-become-bridges-as-church-enters-implementation-phase/",
  },
  {
    title: "Young Christians Gather in Romania to Reconnect Faith and Community",
    category: "Faith & Culture",
    summary:
      "Thousands of young Orthodox Christians from Romania and more than 40 countries gathered in Bucharest for the International Meeting of Orthodox Youth, focusing on family, Christian faith, community, and the challenges of secularization and digital isolation.",
    source: "Associated Press",
    url: "https://apnews.com/article/073e4a9256c5ef4eda6d357be7d0833b",
  },
];

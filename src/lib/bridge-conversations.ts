import danielDarling from "@/assets/carousel/daniel-darling.png";
import pic3 from "@/assets/carousel/Pic3.png";
import pic4 from "@/assets/carousel/Pic4.png";

export type TranscriptBlock = { role?: string; text: string };
export type TranscriptSection = {
  part: string;
  title: string;
  question: string;
  answer: TranscriptBlock[];
};

export type Conversation = {
  id: string;
  photo: string;
  photoAlt: string;
  title: string;
  subtitle: string;
  quote: string;
  info: { label: string; value: string[] }[];
  watch: { youtube?: string; facebook?: string };
  editorsNote: string[];
  aboutGuest: string[];
  overview?: string[];
  transcript: TranscriptSection[];
};

export const conversations: Conversation[] = [
  {
    id: "christian-patriotism-in-a-divided-america",
    photo: danielDarling,
    photoAlt: "Daniel Darling during the MBI Bridge Conversations interview",
    title: "Christian Patriotism in a Divided America",
    subtitle: "A Conversation with Daniel Darling",
    quote: "You can deeply love your country without putting your country in God's place.",
    info: [
      { label: "Guest", value: ["Daniel Darling", "Christian Author, Speaker, and Public Theologian"] },
      { label: "Interviewer", value: ["Julia", "MBI Reporter"] },
      { label: "Location", value: ["Fort Worth, TX"] },
      { label: "Date", value: ["July 2026"] },
    ],
    watch: {},
    editorsNote: [
      "In an increasingly polarized political and cultural environment, the relationship between Christian faith, national identity, patriotism, and nationalism has become an increasingly important question for Christians in public life.",
      "Daniel Darling, author of In Defense of Christian Patriotism, has spent years exploring this relationship from within the American evangelical tradition. Rather than treating patriotism and Christianity as competing identities, Darling argues that Christians can genuinely love their country while remaining firmly grounded in their identity in Christ.",
      "This conversation, conducted by Multicultural Bridge Initiative (MBI) at Southwestern Baptist Theological Seminary, revisits these questions from a new perspective. Rather than simply revisiting the arguments of his book, the conversation asks what Darling has come to understand differently since writing it.",
      "The discussion explores the distinction between Christian patriotism and nationalism, the proper ordering of Christian loves, the global nature of the Church, Christian civic engagement, political polarization, America's complicated history, and the responsibility of Christians to remain engaged in public life without allowing politics to become a substitute for faith.",
      "For MBI, this conversation also raises a broader question: Can Christians deeply love their own nations while simultaneously recognizing that the body of Christ transcends national borders?",
    ],
    aboutGuest: [
      "Daniel Darling is a Christian author, speaker, and public theologian whose work focuses on Christianity, culture, public life, and the role of Christians in a changing society.",
      "He is the author of In Defense of Christian Patriotism, in which he explores the relationship between Christian faith and love of country while drawing a distinction between patriotism and nationalism.",
      "Through his writing, teaching, and public engagement, Darling has encouraged Christians to participate meaningfully in civic life while maintaining their ultimate identity and hope in Christ.",
      "His work is particularly relevant to ongoing conversations about Christian public witness, political polarization, national identity, and the relationship between faith and culture.",
    ],
    transcript: [
      {
        part: "Interview Part 1",
        title: "Christian Patriotism and the Ordering of Our Loves",
        question:
          "You published In Defense of Christian Patriotism, and afterward continued to explore patriotism, nationalism, and the role of Christians in public life. Since writing the book, have you come to any new understandings about this issue?",
        answer: [
          { text: "I wouldn't say that my basic position has changed since writing the book. If anything, I have become even more convinced of how important it is to distinguish between patriotism and nationalism." },
          { text: "At the same time, I've become increasingly aware of how difficult it can be to actually live faithfully within that distinction." },
          { text: "When I wrote In Defense of Christian Patriotism, I wanted to make the case that Christians don't have to choose between loving Christ and loving their country. We can be grateful for our country. We can serve our neighbors. We can participate in public life. And we can genuinely love the place we call home." },
          { text: "But over the past year, I've increasingly realized that the real challenge isn't simply defining patriotism. The deeper challenge is understanding how to properly order the things we love." },
          { text: "As Christians, we have many legitimate loves. We love our families, our churches, our communities, and our countries. But all of these loves have to exist under our love for God and our identity in Christ." },
          { text: "I've also become increasingly convinced that Christian patriotism must be a humble patriotism. It should be able to celebrate the things that are worthy of celebration in our country while also honestly acknowledging where our country has failed." },
          { text: "And perhaps most importantly, I've been thinking more and more about the global nature of Christianity. The Church of Christ is not an American church. It is not a Chinese church, an African church, or a Thai church. It is a global Church." },
          { text: "So I can deeply love America without believing that America is more important than other nations. I can be grateful for my country while genuinely celebrating what God is doing among other peoples and in other nations." },
          { text: "In fact, I think this is one of the great gifts of Christianity: Christianity doesn't erase our national identities; it helps us put those identities in their proper place." },
          { text: "We need Christians who can say, \u201cI love my country,\u201d but who will not say, \u201cMy country is my ultimate identity.\u201d We also need Christians who, even when they disagree politically, refuse to treat one another as enemies. That is much harder than writing a book about the subject. And perhaps that is where the real work begins." },
        ],
      },
      {
        part: "Interview Part 2",
        title: "Patriotism and Nationalism",
        question: "When you look back at your work on Christian engagement in public life, why do you think this issue remains so important today?",
        answer: [
          { text: "I think this issue remains important because we live in a time when different concepts are very easily confused." },
          { text: "When some people hear the word patriotism, they immediately think of nationalism. Others assume that if a Christian talks about loving his or her country, that person must be turning the nation into an idol. I think both approaches miss something important." },
          { text: "Christians can love their country. We can be grateful for the place where we were born, raised, or live. We can honor those who have sacrificed for their country. We can want our country to prosper. We can participate in public life. We can work to make our communities better." },
          { text: "But we must also remember: our country is not our God. Christians belong to Christ first, and only then to a particular nation." },
          { text: "That is why I wrote this book. I wanted to help Christians rediscover a healthy and humble form of patriotism." },
        ],
      },
      {
        part: "Interview Part 3",
        title: "What Makes Patriotism Christian?",
        question: "How would you explain the difference between Christian patriotism and Christian nationalism in the simplest possible terms?",
        answer: [
          { text: "I would say that the key question isn't simply whether you love your country. The key question is: what place does your country occupy in your heart?" },
          { text: "Patriotism can say, \u201cI love my country, and I want it to become better.\u201d Nationalism can easily become, \u201cMy country is more important than other countries.\u201d That is a very important distinction." },
          { text: "Healthy Christian patriotism does not require us to look down on other nations. A person can deeply love America while respecting people from China, Thailand, Korea, India, Nigeria, or any other country. Every human being is made in the image of God." },
          { text: "So loving your country does not require you to hate someone else's country. That is one reason I believe Christian patriotism is compatible with the universality of Christianity." },
        ],
      },
      {
        part: "Interview Part 4",
        title: "Faith, Conservatism, and Christian Nationalism",
        question: "You are a traditional evangelical Christian with generally conservative positions, yet you are very cautious about Christian nationalism. Some might see those as contradictory. How do you respond?",
        answer: [
          { text: "I don't think they are contradictory. In fact, I think we need to recover the distinction between conservatism and nationalism." },
          { text: "A person can believe in traditional marriage, the dignity of human life, religious freedom, family, church, and traditional Christian ethics while still rejecting the idea that national politics should become a form of religion." },
          { text: "I believe Christians should take public life seriously. But our goal in public life should not be to create a \u201cChristian nation\u201d maintained through political power. We engage in public life because we love our neighbors. There is a significant difference between those two things." },
        ],
      },
      {
        part: "Interview Part 5",
        title: "Christian Civic Engagement",
        question: "You have written about Christian civic engagement. What do you think American Christians most need to recover today?",
        answer: [
          { text: "I think we first need to recover a sense of responsibility. A democratic society cannot be sustained by politicians alone. Ordinary Christians have responsibilities too." },
          { text: "You can serve in your community. You can participate in schools, local government, and charitable organizations. You can help people who are poor. You can protect vulnerable people. You can vote and participate in public conversations." },
          { text: "Public life isn't just what happens in Washington. It begins in our communities." },
          { text: "So I don't want Christians to withdraw from public life simply because the political environment is difficult. Instead, we should become even more intentional about participating." },
        ],
      },
      {
        part: "Interview Part 6",
        title: "Political Division and Christian Unity",
        question: "The political environment in America is deeply polarized. Can Christians disagree with one another politically and still remain united?",
        answer: [
          { text: "Absolutely. In fact, I think we have to learn how to do that. Christians don't need to agree on every political issue." },
          { text: "We need to relearn the difference between \u201cI disagree with you\u201d and \u201cYou are my enemy.\u201d Those are completely different things." },
          { text: "We can disagree deeply about immigration, economic policy, foreign policy, or even presidential candidates. And yet we can still worship together." },
          { text: "Because our shared identity is not Republican or Democrat. Our shared identity is: we are in Christ." },
        ],
      },
      {
        part: "Interview Part 7",
        title: "Christian Public Witness",
        question: "What do you think is one of the greatest challenges facing American Christians in the public sphere today?",
        answer: [
          { text: "One of the greatest challenges is that we can too easily begin to treat political victory as spiritual victory. If a Christian candidate wins, we may think God has won. If a candidate we oppose wins, we may feel that everything is lost." },
          { text: "But Christianity doesn't understand history that way. Our hope does not come from a president. It does not come from a political party. And it does not come from a nation. Our hope comes from Christ." },
          { text: "A mature Christian should therefore be able to remain faithful after political defeat and remain humble after political victory." },
        ],
      },
      {
        part: "Interview Part 8",
        title: "Telling the Full Story of America",
        question: "You have emphasized the importance of telling the full story of America. Why is that important for Christians?",
        answer: [
          { text: "Because genuine patriotism does not require us to lie. If we love a country, we should be able to tell the truth about its history." },
          { text: "There are many things in American history that are worthy of gratitude — a tradition of liberty, constitutional government, religious freedom, and people who made enormous sacrifices for these principles. But American history also contains deeply painful and dark chapters. Slavery, racial injustice, and other historical failures have to be taken seriously." },
          { text: "I don't believe that pointing out a nation's sins means that you don't love that nation. In fact, I think the opposite is true. Mature patriotism can say, \u201cThis is something for which we should be grateful, and this is something for which we need to repent.\u201d" },
          { text: "That is actually very consistent with Christianity. Christianity has never asked us to deny sin. It asks us to face sin and seek repentance and renewal." },
        ],
      },
      {
        part: "Interview Part 9",
        title: "Patriotism, Repentance, and Love",
        question: "So should Christian patriotism also include repentance?",
        answer: [
          { text: "Absolutely. If we really love our country, we shouldn't praise it only on national holidays. When our country does something wrong, we should be willing to say, \u201cThat is wrong.\u201d" },
          { text: "Real love doesn't mean unconditional praise. Sometimes real love requires telling the truth." },
          { text: "A parent loves a child and therefore doesn't tell that child that everything he or she does is right. In the same way, Christians who love their country should be willing to help their country become better." },
        ],
      },
      {
        part: "Interview Part 10",
        title: "National Identity and Our Identity in Christ",
        question: "How can Christians prevent national identity from eventually becoming more important than their Christian identity?",
        answer: [
          { text: "I think we have to continually remind ourselves: a nation may be a place God has given us, but it is not God." },
          { text: "Our national identity matters, but it is not our ultimate identity. A Christian can say, \u201cI am an American,\u201d but must also know, \u201cI am first a Christian.\u201d" },
          { text: "And that identity should actually lead us to greater love for people from other nations, not less. If my patriotism prevents me from loving a Christian from China, Iran, Nigeria, or anywhere else, then something has gone wrong with my patriotism. Because in Christ, we belong to a much larger family." },
        ],
      },
      {
        part: "Interview Part 11",
        title: "A Global Church Beyond National Borders",
        question: "Can multicultural Christian communities become an important way of resisting Christian nationalism?",
        answer: [
          { text: "I believe they can. And I think they provide an incredibly important witness." },
          { text: "When an American Christian can genuinely love a Chinese Christian, a Thai Christian, a Korean Christian, or an African Christian, that person is demonstrating something important: the kingdom of Christ is larger than our national borders." },
          { text: "That doesn't require us to abandon our cultures. In fact, I believe healthy Christianity allows different cultures to preserve their good traditions. We can have different languages, foods, music, histories, and national identities. And yet we can still become one body in Christ." },
          { text: "That doesn't erase our differences. It makes our differences part of the community." },
        ],
      },
      {
        part: "Interview Part 12",
        title: "Patriotism Without American-Centered Christianity",
        question: "So the Christian patriotism you are describing is not a form of American-centered Christianity?",
        answer: [
          { text: "No. I believe Christians can deeply love their own country while refusing to believe that their country is the center of the world. That is an important distinction." },
          { text: "I love America. But I also want Americans to learn from other countries. I want American Christians to know Christians from around the world." },
          { text: "Because when we actually get to know people from other places, we discover something: they love their families. They want a future for their children. They want peace for their countries. They worship Christ in their churches." },
          { text: "That can help us move beyond many of the artificial divisions between \u201cus\u201d and \u201cthem.\u201d" },
        ],
      },
      {
        part: "Interview Part 13",
        title: "Young Christians and Public Life",
        question: "If you could give one piece of advice to young Christians who are deeply disappointed by politics and considering withdrawing from public life altogether, what would you tell them?",
        answer: [
          { text: "I would tell them: don't withdraw. But don't make politics your religion either." },
          { text: "You can participate. You can vote. You can serve. You can engage in public conversations. You can speak up for the things you believe are right." },
          { text: "But never forget that your neighbor is not your enemy. And don't treat any political leader as a messiah. No president can save America. No political party can save America. Ultimately, only Christ can save." },
          { text: "So we can take politics seriously, but we must participate in politics as Christians." },
        ],
      },
      {
        part: "Interview Part 14",
        title: "A Final Word on Christian Patriotism",
        question: "If you were to summarize the central message of In Defense of Christian Patriotism for Christians around the world in one sentence, what would you say?",
        answer: [
          { text: "I would probably say: you can deeply love your country without putting your country in God's place." },
          { text: "You can be grateful for your country. You can serve it. You can want it to become better. You can honestly acknowledge its failures. You can work for its future. And at the same time, you can love people from other countries." },
          { text: "Because your Christian identity does not make your love smaller by limiting it to one nation. It actually expands your love to the whole world." },
        ],
      },
      {
        part: "Closing Reflection",
        title: "Julia Li, MBI",
        question: "What kind of love is your patriotism producing?",
        answer: [
          { text: "Thank you, Daniel. Perhaps this is one of the things we most need to rediscover today: Christianity does not require us to choose between loving our country and loving our neighbor." },
          { text: "The deeper question is not simply, \u201cDo you love your country?\u201d It is, \u201cWhat kind of love is your patriotism producing?\u201d" },
          { text: "If patriotism makes us more humble, more willing to serve, more honest about our own country, and more willing to love people from other nations, then it can become a genuine public virtue." },
          { text: "But if it leads us to believe that our nation is superior to others, if it replaces God with the state, or if it allows politics to replace the gospel, then we have crossed an important line." },
          { text: "Perhaps Christian patriotism begins with gratitude, but it must ultimately lead us to love." },
        ],
      },
    ],
  },
  {
    id: "faith-peace-future-of-asia",
    photo: pic3,
    photoAlt: "Most Rev. Archbishop Bejoy Nicephorus D'Cruze, OMI, during the MBI interview",
    title: "Faith, Peace, and the Future of Asia",
    subtitle: "A Conversation with Most Rev. Archbishop Bejoy Nicephorus D'Cruze, OMI",
    quote: "True peace begins not with military strength, but with reconciliation.",
    info: [
      { label: "Guest", value: ["Most Rev. Archbishop Bejoy Nicephorus D'Cruze, OMI", "Archbishop of Dhaka, Bangladesh"] },
      { label: "Interviewer", value: ["Christine", "MBI Reporter"] },
      { label: "Location", value: ["Jakarta, Indonesia"] },
      { label: "Date", value: ["July 25, 2026"] },
    ],
    watch: {
      youtube: "https://youtu.be/5IcGlyGwJ0M",
      facebook: "https://www.facebook.com/share/v/198brkCHqz/",
    },
    editorsNote: [
      "At a time when many believe that peace must be secured through military strength, Pope Leo XIV reminds us that true peace begins by laying aside fear, hostility, and division. It is this vision that inspired Multicultural Bridge Initiative (MBI) to launch Bridge Conversations, our flagship interview series exploring faith, peace, and the future of the Church in Asia.",
      "In July 2026, the 12th Plenary Assembly of the Federation of Asian Bishops' Conferences (FABC) was held in Jakarta, Indonesia, bringing together Church leaders from across Asia to reflect on the mission of the Church in an increasingly complex world. During the Assembly, MBI was honored to conduct interviews on site and, with the assistance of the FABC Secretariat, had the privilege of speaking with Most Rev. Archbishop Bejoy Nicephorus D'Cruze, OMI, Archbishop of Dhaka, Bangladesh.",
      "Inspired by Pope Leo XIV's new book, Unarmed and Disarming: Peace Is a Gift, this conversation explores the Church's vision for peace in Asia, Christian unity, and the shared responsibility of believers to become peacemakers in today's world.",
    ],
    aboutGuest: [
      "Most Rev. Archbishop Bejoy Nicephorus D'Cruze, OMI is the Archbishop of Dhaka, Bangladesh. A member of the Missionary Oblates of Mary Immaculate (OMI), he has served the Catholic Church in Bangladesh for many years in pastoral leadership, evangelization, and theological formation. As Archbishop of Dhaka, he is committed to promoting Christian unity, interreligious dialogue, peacebuilding, and the faithful witness of the Church within Bangladesh's diverse religious and cultural context.",
    ],
    transcript: [
      {
        part: "Interview Part 1",
        title: "Faith, Peace, and the Future of Asia",
        question:
          "Today, many people believe that peace can only be achieved through military strength or deterrence. Yet Pope Leo XIV has repeatedly reminded the Church that true and lasting peace cannot be built through weapons or violence. From your perspective, how can this vision of peace take deeper root in Asia, where many nations continue to face tensions, conflicts, and historical divisions?",
        answer: [
          { text: "Peace can never be established through weapons, fighting, or war—at least not a lasting peace." },
          { text: "War only creates more enemies. It breeds greater hostility, deeper resentment, and a desire for revenge. It leaves behind wounds and suffering rather than reconciliation." },
          { text: "True peace begins with trust." },
          { text: "It grows through reconciliation, patience, and a sincere willingness to engage with one another. Peace also requires active effort. It is built through dialogue, through forming genuine relationships, and through treating every person with respect and dignity." },
          { text: "Only when we recognize the dignity of every human person can authentic relationships be formed. And only through relationships can lasting peace and mutual trust be established." },
          { text: "Love, reconciliation, trust, and respect are not simply beautiful ideals—they are the essential foundations of peace. These are the values that can help build peaceful societies throughout Asia." },
        ],
      },
      {
        part: "Interview Part 2",
        title: "Peace: A Gift from God and a Responsibility for All",
        question:
          "Since the beginning of his pontificate, Pope Leo XIV has consistently emphasized that peace is both a gift from God and a responsibility entrusted to all humanity. In the pastoral ministry of the Church in Asia, how can believers and the wider public be encouraged to understand that peace is not simply something we wait for, but something we are all called to build, protect, and pass on?",
        answer: [
          { text: "For us as believers, peace is first and foremost a gift from God." },
          { text: "We believe that Jesus Christ came to bring peace—not only to individuals, but also to society and to all humanity. Throughout His earthly ministry, He constantly proclaimed and taught the message of peace." },
          { text: "Even in the moments before His Passion, when His disciples wished to respond with violence, Jesus instructed them not to take up the sword. After His resurrection, His very first words to the disciples were, \u201cPeace be with you.\u201d Christ offers a peace that the world itself cannot give." },
          { text: "Because peace is God's gift, we receive it with gratitude. Yet receiving this gift also brings responsibility." },
          { text: "God calls each of us to become builders of peace—through love, trust, mutual support, healthy relationships, and care for the poor and those in need." },
          { text: "Therefore, peace is never something we simply wait for. While we continually pray for God's blessing, we must also actively work to establish peace, safeguard it, and prevent even small conflicts from destroying it." },
          { text: "At the same time, we have the responsibility to hand this gift of peace on to the next generation. We are called to become bearers of peace, witnesses to peace, and instruments through whom peace spreads throughout society." },
        ],
      },
      {
        part: "Interview Part 3",
        title: "Bearing Witness to Peace Together in Asia",
        question:
          "As an international Christian media and educational platform, we have been greatly encouraged by Pope Leo XIV's call for Christians to bear witness to peace together. In your view, how can the Catholic Church and other Christian traditions across Asia strengthen their cooperation—while respecting one another's traditions—in responding to war, conflict, poverty, and social division, and become peacemakers throughout the continent?",
        answer: [
          { text: "Asia is an extraordinarily diverse continent. We are home to many nations, cultures, religions, and traditions. Precisely because of this diversity, mutual understanding is not always easy." },
          { text: "Yet peace is first witnessed not through words alone, but through the way we live." },
          { text: "We bear witness to peace through our daily lives, through genuine encounters with one another, through respectful dialogue, and through our willingness to serve those who are poor and vulnerable. Our communication, our relationships, and our acts of charity all become visible signs of God's peace in society." },
          { text: "At the same time, Christians are called to embrace the way of nonviolence." },
          { text: "We must courageously oppose war and every form of violence—not by responding with violence ourselves, but through peaceful means. Through public witness, responsible communication, education, publications, dialogue, and peaceful advocacy, we can appeal to the conscience of society and to all people of goodwill." },
          { text: "In this way, Christians of different traditions can stand together as credible witnesses to peace. Together, we can help build societies marked by reconciliation, justice, and lasting peace." },
        ],
      },
      {
        part: "Interview Part 4",
        title: "Synodality: Walking Together for Peace in Asia",
        question:
          "Synodality is not only a way for the Church to journey together internally, but also an invitation for the Church to walk alongside the wider world. The gathering of bishops from across Asia here in Indonesia is itself a powerful witness to communion across nations, peoples, and cultures. Looking ahead, do you envision even greater cooperation among the churches in Asia in bearing a united witness to peace, reconciliation, and social harmony throughout the region?",
        answer: [
          { text: "The synodal journey initiated by our late Holy Father, Pope Francis, has offered the Church a renewed vision of how we are called to live and serve together." },
          { text: "Following the worldwide synodal process that began in 2021, bishops, cardinals, clergy, religious, and lay representatives from around the world gathered in Rome for the Synod Assemblies in 2023 and 2024. Those gatherings produced important reflections, but more importantly, they reminded us of the heart of synodality." },
          { text: "At its core, synodality is about communion. The Church is called to be a community of relationships—one in which we love one another, journey together, and build fraternity among God's people." },
          { text: "The second pillar is participation. No one should feel excluded from the life and mission of the Church. Every person has something valuable to contribute. Each individual possesses unique gifts and talents that can serve the common good. When everyone offers what they have, even in small ways, those contributions together become a powerful force for unity, fraternity, and peace." },
          { text: "The third pillar is mission. The Church is called to be the light of the world and the salt of the earth. Our mission is to help make the world a better place by witnessing to the Gospel through love, charity, justice, solidarity, and care for the poor and the marginalized." },
          { text: "For this reason, synodality is far more than an internal ecclesial process or a spiritual concept. It is a way of life." },
          { text: "It calls us to build harmony, strengthen unity, foster fraternity, work together, and accompany one another in serving society. The values of Jesus Christ are meant not only for believers within the Church, but also to inspire our relationships with other Christian communities, people of other religions, and all people of goodwill." },
          { text: "This is why gatherings such as this meeting of the bishops of Asia are so important. We come together not simply to discuss ideas, but to discern how the vision of synodality can be lived out in our local churches and in our societies." },
          { text: "That also means giving greater participation to young people, recognizing the gifts and leadership of women, caring for those on the margins, and encouraging every member of society to contribute to the common good." },
          { text: "If we truly walk together in this spirit, we can build a society marked by peace, justice, mutual respect, and fraternity—a society where every person is valued, and where the Gospel becomes a living witness of hope for the world." },
        ],
      },
    ],
  },
  {
    id: "faithful-leadership-in-a-changing-culture",
    photo: pic4,
    photoAlt: "Pastor Keith Sanders during the MBI interview",
    title: "Faithful Leadership in a Changing Culture",
    subtitle: "A Conversation with Pastor Keith Sanders",
    quote: "Faithful ministry begins with faithfulness to God's Word.",
    info: [
      { label: "Guest", value: ["Keith Sanders", "Senior Pastor, First Baptist Church Keller", "Texas, United States"] },
      { label: "Interviewer", value: ["Julia", "MBI Reporter"] },
      { label: "Interview Format", value: ["Online Interview"] },
      { label: "Location", value: ["Dallas, Texas, USA"] },
    ],
    watch: { youtube: "https://youtu.be/KP2mKoH_HCU" },
    editorsNote: [
      "This interview is part of Bridge Conversations, the flagship interview series of the Multicultural Bridge Initiative (MBI), featuring thoughtful conversations with Christian leaders, scholars, and ministry practitioners from around the world.",
      "Conducted online by Julia, MBI Reporter based in Dallas, Texas, this conversation explores faithful pastoral leadership, biblical preaching, discipleship, and the mission of the local church in today's rapidly changing culture.",
      "Drawing on more than two decades of pastoral ministry, Pastor Keith Sanders shares his reflections on shepherding God's people, equipping believers through Scripture, and leading the Church with faithfulness, wisdom, and hope. We are honored to feature his insights and pray that this conversation will encourage pastors, church leaders, and Christians around the world to remain steadfast in their calling and faithful to God's Word.",
    ],
    aboutGuest: [
      "Keith Sanders has served as Senior Pastor of First Baptist Church Keller in Texas since 2005. Before becoming Senior Pastor, he faithfully served on the church's pastoral staff for nearly five years and previously pastored a local church in Mississippi for more than five years.",
      "He graduated from Mississippi State University and Southwestern Baptist Theological Seminary. Throughout his ministry, Keith has remained committed to biblical preaching, disciple-making, and equipping believers to faithfully apply God's Word in today's culture.",
      "Keith and his wife, Melissa, live in Keller, Texas, and are blessed with one son and three daughters.",
    ],
    overview: [
      "In this conversation, Pastor Keith Sanders reflects on faithful pastoral leadership, biblical preaching, discipleship, and the challenges facing today's Church. He also shares practical insights on how believers can remain grounded in Scripture, cultivate spiritual maturity, and faithfully live out the Gospel in an increasingly complex and changing world.",
    ],
    transcript: [
      {
        part: "Question 1",
        title: "Why do Christians disagree?",
        question: "Why do Christians disagree? Why do sincere Christians reach different conclusions from the Bible?",
        answer: [
          { text: "Well, the simple answer is that we're human. We're not God. Although we have the indwelling presence of the Holy Spirit, and we know that Jesus prayed that we would be unified, we also bring our own histories and experiences to our reading of theology and Scripture. Sometimes we arrive at different conclusions." },
          { text: "That doesn't necessarily mean one person or the other is wrong. In our church, we have about 2,200 members. I don't know of any church where everyone agrees on every single doctrine. We seek to teach the truth, and we believe the Bible is understandable, but disagreements do exist." },
        ],
      },
      {
        part: "Question 2",
        title: "Is theological disagreement inevitable?",
        question: "Is theological disagreement inevitable?",
        answer: [
          { text: "I wouldn't say theological disagreement is inevitable, but it certainly isn't rare. Most disagreements are not so serious that Christians have to separate from one another or break fellowship." },
          { text: "Usually, disagreements involve secondary or tertiary issues, such as the gifts of the Holy Spirit or eschatology. Every church must determine which doctrines are essential and which serve as tests of doctrinal commitment." },
          { text: "Here at First Baptist, we use the Baptist Faith and Message 2000. That's the confession we ask members to affirm when they join our church." },
        ],
      },
      {
        part: "Question 3",
        title: "How do we distinguish between essential doctrines and secondary issues?",
        question: "How do we distinguish between essential doctrines and secondary issues?",
        answer: [
          { text: "That's not always easy, because what one person considers secondary may be primary to someone else." },
          { text: "For us, doctrines concerning salvation and the identity of Jesus Christ are essential. These are what we call the fundamentals of the faith." },
          { text: "To become a member of our church—and for us to recognize someone as a brother or sister in Christ—they must affirm these core doctrines, what Jude described as \u201cthe faith once for all delivered to the saints.\u201d" },
          { text: "Other doctrines allow room for differing opinions while still maintaining fellowship and unity within the same church." },
        ],
      },
      {
        part: "Question 4",
        title: "Why has healthy theological conversation become increasingly difficult today?",
        question: "Why has healthy theological conversation become increasingly difficult today?",
        answer: [
          { text: "I think much of it is due to growing political polarization. Media, especially cable news, has contributed to this environment." },
          { text: "There really isn't such a thing as a completely unbiased news outlet anymore. Much of the media focuses on making the other side look as bad as possible while making itself look as good as possible. As a result, the middle ground has largely disappeared in our culture, and unfortunately, to some extent, this has affected the church as well." },
        ],
      },
      {
        part: "Question 5",
        title: "Has social media intensified division within the Church?",
        question: "Has social media intensified division within the Church?",
        answer: [
          { text: "It certainly has the potential to." },
          { text: "Like many human inventions, social media is morally neutral. It can be used to spread the Gospel, but it can also be used to create division." },
          { text: "Unfortunately, in my experience, it has caused more division than unity. Personally, I stay off social media because I believe it can be very dangerous, and I often encourage others to be cautious about it as well." },
        ],
      },
      {
        part: "Question 6",
        title: "How should young Christians respond to conflicting voices?",
        question: "How should young Christians respond to conflicting voices?",
        answer: [
          { text: "They should listen respectfully to everyone, but they must search the Scriptures for themselves, just like the Bereans in the Book of Acts, to see whether what they are hearing is truly consistent with God's Word." },
        ],
      },
    ],
  },
];

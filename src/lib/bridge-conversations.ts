import bc3 from "@/assets/BC3.png.asset.json";
import pic3 from "@/assets/Pic3.png.asset.json";
import pic4 from "@/assets/Pic4.png.asset.json";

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
    id: "faith-peace-future-of-asia",
    photo: pic3.url,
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
    photo: pic4.url,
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

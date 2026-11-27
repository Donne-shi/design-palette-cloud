import franciscoPhoto from "@/assets/bridge-conversations/francisco-carin.png";
import gianniPhoto from "@/assets/bridge-conversations/gianni-criveller.png";

export type BridgeConversationDocument = {
  id: string;
  photo: string;
  photoAlt: string;
  title: string;
  subtitle: string;
  preview: string;
  documentPath: string;
};

export const bridgeConversationDocuments: BridgeConversationDocument[] = [
  {
    id: "seeking-unity-francisco-carin",
    photo: franciscoPhoto,
    photoAlt: "Father Francisco Carin, CMF, speaking at a Bridge Conversations panel",
    title: "Seeking Unity in the Chinese Church Amid Differences",
    subtitle:
      "An MBI Interview with Father Francisco Carin, CMF, Director of the Ferdinand Verbiest Research Center in Taipei and a Featured Speaker at the International Academic Symposium Commemorating the Centenary of the Ordination of China’s First Six Indigenous Bishops",
    preview:
      "Unity in the Church does not mean eliminating differences, but rather seeking a shared faith amid those differences.",
    documentPath: "/bridge-conversation-francisco.txt",
  },
  {
    id: "seeking-unity-gianni-criveller",
    photo: gianniPhoto,
    photoAlt: "Professor Gianni Criveller speaking at a Bridge Conversations panel",
    title: "Seeking Unity in the Chinese Church Amid Differences",
    subtitle:
      "An MBI Interview with Gianni Criveller, Main Speaker at the International Academic Symposium Commemorating the Centenary of the Ordination of China’s First Six Indigenous Bishops, Academic Dean and Professor of Theology at the PIME International Missionary School of Theology",
    preview:
      "Unity in the Church does not mean eliminating differences, but rather seeking a shared faith amid those differences.",
    documentPath: "/bridge-conversation-gianni.txt",
  },
];

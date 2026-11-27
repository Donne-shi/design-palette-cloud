import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import bc3 from "@/assets/carousel/BC3.png";
import pic1 from "@/assets/carousel/Pic1.png";
import pic2 from "@/assets/carousel/Pic_2.png";
import pic5 from "@/assets/carousel/Pic5.png";
import pic6 from "@/assets/carousel/pic_6.png";
import franciscoPhoto from "@/assets/bridge-conversations/francisco-carin.png";
import gianniPhoto from "@/assets/bridge-conversations/gianni-criveller.png";

const slides = [
  {
    src: franciscoPhoto,
    alt: "Father Francisco Carin, CMF, speaking at a Bridge Conversations panel",
    href: "/bridge-conversations#seeking-unity-francisco-carin",
    fit: "contain",
  },
  {
    src: gianniPhoto,
    alt: "Professor Gianni Criveller speaking at a Bridge Conversations panel",
    href: "/bridge-conversations#seeking-unity-gianni-criveller",
    fit: "contain",
  },
  { src: bc3, alt: "Bridge Conversations — Christian Patriotism in a Divided America, with Daniel Darling", href: "/bridge-conversations#christian-patriotism-in-a-divided-america" },
  { src: pic1, alt: "Bridge Conversations — interview with Keith Sanders", href: "/bridge-conversations#faithful-leadership-in-a-changing-culture" },
  { src: pic2, alt: "Bridge Conversations — Faith, Peace, and the Future of Asia", href: "/bridge-conversations#faith-peace-future-of-asia" },
  { src: pic5, alt: "MBI — Interviews, Events, Content", href: "/bridge-conversations" },
  { src: pic6, alt: "Bridge Conversations — Bridging faith, building understanding", href: "/bridge-conversations" },
];

export function ConversationsCarousel() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % slides.length), 5500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative group overflow-hidden bg-secondary/40">
      <a href={slides[i].href} aria-label={`Read: ${slides[i].alt}`} className="block">
        <div className="relative aspect-[3/2]">
          {slides.map((s, idx) => (
            <img
              key={s.src}
              src={s.src}
              alt={s.alt}
              loading={idx === 0 ? "eager" : "lazy"}
              className={`absolute inset-0 h-full w-full ${s.fit === "contain" ? "object-contain" : "object-cover"} transition-opacity duration-700 ${idx === i ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </div>
      </a>

      <button
        aria-label="Previous slide"
        onClick={() => setI((v) => (v - 1 + slides.length) % slides.length)}
        className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-background/70 text-foreground opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button
        aria-label="Next slide"
        onClick={() => setI((v) => (v + 1) % slides.length)}
        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-background/70 text-foreground opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ChevronRight className="h-4 w-4" />
      </button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((s, idx) => (
          <button
            key={s.src}
            aria-label={`Go to slide ${idx + 1}`}
            onClick={() => setI(idx)}
            className={`h-1.5 w-6 transition-colors ${idx === i ? "bg-accent" : "bg-background/60"}`}
          />
        ))}
      </div>
    </div>
  );
}

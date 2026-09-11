import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import bc3 from "@/assets/BC3.png.asset.json";
import pic1 from "@/assets/Pic1.png.asset.json";
import pic2 from "@/assets/Pic_2.png.asset.json";
import pic5 from "@/assets/Pic5.png.asset.json";
import pic6 from "@/assets/pic_6.png.asset.json";

const slides = [
  { src: bc3.url, alt: "Bridge Conversations — Christian Patriotism in a Divided America, with Daniel Darling" },
  { src: pic1.url, alt: "Bridge Conversations — interview with Keith Sanders" },
  { src: pic2.url, alt: "Bridge Conversations — Faith, Peace, and the Future of Asia" },
  { src: pic5.url, alt: "MBI — Interviews, Events, Content" },
  { src: pic6.url, alt: "Bridge Conversations — Bridging faith, building understanding" },
];

export function ConversationsCarousel() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % slides.length), 5500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative group overflow-hidden bg-secondary/40">
      <Link to="/bridge-conversations" className="block">
        <div className="relative aspect-[3/2]">
          {slides.map((s, idx) => (
            <img
              key={s.src}
              src={s.src}
              alt={s.alt}
              loading={idx === 0 ? "eager" : "lazy"}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${idx === i ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </div>
      </Link>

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

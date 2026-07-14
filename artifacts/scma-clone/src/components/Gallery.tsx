import { useLayoutEffect, useRef, useState } from "react";
import { img } from "../lib/assets";

const slides: Array<
  { type: "image"; file: string; width: number } | { type: "text"; width: number }
> = [
  { type: "image", file: "img-428c2ce5ea.jpg", width: 900 },
  { type: "image", file: "img-7f5d871717.jpg", width: 1067 },
  { type: "image", file: "img-3a6ac45a0d.jpg", width: 903 },
  { type: "image", file: "img-4f0fd95560.jpg", width: 1067 },
  { type: "image", file: "img-f3508d6c97.jpg", width: 900 },
  { type: "image", file: "img-ae9d2c74b2.jpg", width: 900 },
  { type: "text", width: 600 },
  { type: "image", file: "img-9606644aa9.jpg", width: 905 },
  { type: "image", file: "img-ca64a96568.jpg", width: 1002 },
  { type: "image", file: "img-b693aaff12.jpg", width: 900 },
  { type: "image", file: "img-79f5e8a032.jpg", width: 1067 },
  { type: "image", file: "img-3aa2c55316.jpg", width: 900 },
  { type: "image", file: "img-8818b3a468.jpg", width: 450 },
  { type: "image", file: "img-3a6b63ff1b.jpg", width: 1066 },
  { type: "image", file: "img-52c364c578.jpg", width: 600 },
  { type: "image", file: "img-2b16f0f6da.jpg", width: 600 },
  { type: "image", file: "img-0583e6504e.jpg", width: 1066 },
  { type: "image", file: "img-7a583df345.jpg", width: 600 },
  { type: "image", file: "img-8f8af9a1cf.jpg", width: 600 },
  { type: "image", file: "img-ef8563a304.jpg", width: 1066 },
  { type: "image", file: "img-7414c6d252.jpg", width: 1066 },
  { type: "image", file: "img-0dc83dba21.jpg", width: 876 },
  { type: "image", file: "img-da12b4288a.jpg", width: 800 },
  { type: "image", file: "img-e864f9cf77.jpg", width: 600 },
];

export default function Gallery() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const apply = () => {
      const child = track.children[index] as HTMLElement | undefined;
      track.style.transform = `translateX(-${child ? child.offsetLeft : 0}px)`;
    };
    apply();
    window.addEventListener("resize", apply);
    return () => window.removeEventListener("resize", apply);
  }, [index]);

  const shift = (dir: 1 | -1) => {
    setIndex((i) => Math.min(Math.max(i + dir, 0), slides.length - 1));
  };

  return (
    <section className="gallery" aria-label="Photo gallery">
      <div className="gallery__viewport">
        <div className="gallery__track" ref={trackRef}>
          {slides.map((s, i) =>
            s.type === "image" ? (
              <div className="gallery__slide" key={i} style={{ width: s.width }}>
                <img
                  src={img(s.file)}
                  alt={`Martial arts training at Santa Cruz Martial Arts Academy, photo ${i + 1}`}
                />
              </div>
            ) : (
              <div
                className="gallery__slide gallery__text-slide"
                key={i}
                style={{ width: s.width }}
              >
                <h2>
                  Find Your
                  <br />
                  Strength
                </h2>
              </div>
            ),
          )}
        </div>
        {index > 0 && (
          <button
            className="gallery__arrow gallery__arrow--prev"
            onClick={() => shift(-1)}
            aria-label="Previous"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
        )}
        {index < slides.length - 1 && (
          <button
            className="gallery__arrow gallery__arrow--next"
            onClick={() => shift(1)}
            aria-label="Next"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}
      </div>
    </section>
  );
}

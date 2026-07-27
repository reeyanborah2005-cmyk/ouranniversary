import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { FloatingHearts } from "@/components/FloatingHearts";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Happy 2nd Anniversary, Shyamantika 💗" },
      {
        name: "description",
        content:
          "A little love letter in a website: two years together since July 28, 2024. Photos, memories and words for Shyamantika.",
      },
      { property: "og:title", content: "Happy 2nd Anniversary, Shyamantika 💗" },
      {
        property: "og:description",
        content:
          "Two years together since July 28, 2024 — photos, memories and a love letter.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Anniversary,
});

/* ══════════════════════════════════════════════════════════════
   1) YOUR PHOTOS — paste your image files here.
   Put your pictures in the "public/photos" folder and change the
   "src" values below (e.g. "/photos/beach.jpg").
   Captions show under each Polaroid.
   ══════════════════════════════════════════════════════════════ */
const PHOTOS = [
  { src: "/photos/image1.jpeg", caption: "Us, together", rotate: -6 },
  { src: "/photos/image2.jpeg", caption: "Your favourite smile", rotate: 4 },
  { src: "/photos/placeholder3.jpg", caption: "Rainy evening", rotate: -3 },
  { src: "/photos/placeholder4.jpg", caption: "Our little trip", rotate: 7 },
  { src: "/photos/placeholder5.jpg", caption: "Just us", rotate: -5 },
  { src: "/photos/placeholder6.jpg", caption: "Two years in", rotate: 3 },
];

/* ══════════════════════════════════════════════════════════════
   2) YOUR LOVE LETTER — edit the text below.
   Each string in LETTER is one paragraph.
   ══════════════════════════════════════════════════════════════ */
const LETTER_GREETING = "My dearest Shyamantika,";
const LETTER = [
  "Two years ago, on the 28th of July, something quietly extraordinary happened: you said yes to me, and my ordinary days started arriving with a little more light in them.",
  "I still remember how nervous I was back then. Now, nervousness has turned into the calmest feeling I know — the certainty that whatever the day brings, I get to tell you about it. You are my favourite conversation, my safest place, and the reason I look forward to the boring Tuesdays as much as the big occasions.",
  "Thank you for your patience when I'm difficult, your laughter when I'm dull, and your love when I've done nothing to deserve it. Thank you for every late-night call, every shared plate of food, every silly argument that ended with us laughing anyway.",
  "Two years is only the beginning. I want all the ones after it — the trips we keep planning, the home we keep imagining, the growing old we keep joking about. I choose you today, and I'll keep choosing you, again and again.",
];
const LETTER_SIGNOFF = "Forever yours,";
const LETTER_SIGNATURE = "Your Man ❤️"; // ← put your name here

function Anniversary() {
  const [letterOpen, setLetterOpen] = useState(false);
  useScrollReveal();

  return (
    <main className="relative overflow-x-hidden">
      <FloatingHearts />

      {/* ─────────────── HERO ─────────────── */}
      <section
        id="hero"
        className="flex min-h-screen flex-col items-center justify-center px-6 text-center"
      >
        <p className="reveal font-body text-xs uppercase tracking-[0.45em] text-muted-foreground">
          Two years of us
        </p>
        <h1 className="reveal mt-6 max-w-4xl font-display text-5xl leading-[1.05] font-semibold text-foreground sm:text-6xl md:text-7xl">
          Happy 2nd Anniversary,
          <span className="mt-3 block font-script text-rose text-6xl leading-tight sm:text-7xl md:text-8xl">
            Shyamantika!
          </span>
        </h1>
        <p className="reveal mt-8 font-display text-xl tracking-widest text-secondary-foreground sm:text-2xl">
          July 28, 2024 — Forever
        </p>

        <a
          href="#gallery"
          className="reveal group mt-14 flex flex-col items-center gap-4"
          aria-label="Click to open your surprise"
        >
          <span className="animate-heart-pulse relative block h-20 w-20 drop-shadow-[0_12px_24px_oklch(0.55_0.19_5/0.45)] transition-transform duration-300 group-hover:scale-110">
            <span className="bubble-heart block">
              <span />
            </span>
          </span>
          <span className="rounded-full border border-border bg-card/70 px-6 py-2.5 font-body text-sm font-medium text-secondary-foreground shadow-soft backdrop-blur transition-colors group-hover:bg-card">
            Click to open your surprise
          </span>
        </a>
      </section>

      {/* ─────────────── PHOTO GALLERY ─────────────── */}
      <section id="gallery" className="px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <h2 className="reveal text-center font-display text-4xl font-semibold text-foreground sm:text-5xl">
            Our little moments
          </h2>
          <p className="reveal mx-auto mt-4 max-w-md text-center font-body text-sm text-muted-foreground">
            Scattered pieces of two years — hover over them.
          </p>

          <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {PHOTOS.map((photo, i) => (
              <div
                key={photo.src}
                className="reveal"
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <figure
                  tabIndex={0}
                  className="polaroid mx-auto w-full max-w-[280px] rounded-sm bg-cream p-3 pb-5 shadow-soft outline-none"
                  style={{ "--rot": `${photo.rotate}deg` } as React.CSSProperties}
                >
                  <div className="aspect-[4/5] w-full overflow-hidden bg-muted">
                    <img
                      src={photo.src}
                      alt={`${photo.caption} — a memory of us`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-3 text-center font-script text-2xl text-secondary-foreground">
                    {photo.caption}
                  </figcaption>
                </figure>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* ─────────────── LOVE LETTER ─────────────── */}
      <section id="letter" className="px-6 pb-32">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="reveal font-display text-4xl font-semibold text-foreground sm:text-5xl">
            A letter for you
          </h2>

          {!letterOpen && (
            <button
              type="button"
              onClick={() => setLetterOpen(true)}
              className="reveal group mx-auto mt-12 block"
              aria-expanded={letterOpen}
            >
              <Envelope />
              <span className="mt-6 block font-body text-sm tracking-wide text-muted-foreground">
                Tap the envelope to open
              </span>
            </button>
          )}

          {letterOpen && (
            <article className="animate-scale-in mt-12 rounded-2xl border border-border bg-cream px-7 py-10 text-left shadow-lift sm:px-12 sm:py-14">
              <p className="font-script text-3xl text-rose">{LETTER_GREETING}</p>
              <div className="mt-6 space-y-5 font-display text-lg leading-relaxed text-foreground">
                {LETTER.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
              <p className="mt-8 font-display text-lg text-secondary-foreground">
                {LETTER_SIGNOFF}
              </p>
              <p className="font-script text-4xl text-rose">{LETTER_SIGNATURE}</p>
            </article>
          )}
        </div>

        <p className="reveal mt-20 text-center font-script text-3xl text-rose">
          Here's to forever ❤
        </p>
      </section>
    </main>
  );
}

/** Wax-sealed envelope illustration that lifts on hover. */
function Envelope() {
  return (
    <span className="relative mx-auto block h-32 w-48 transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-1">
      <span className="absolute inset-0 rounded-md bg-blush shadow-soft" />
      <span
        className="absolute inset-x-0 top-0 h-20 origin-top bg-secondary transition-transform duration-500 group-hover:[transform:rotateX(160deg)]"
        style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
      />
      <span className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary font-script text-xl text-primary-foreground shadow-soft">
        S
      </span>
    </span>
  );
}

/** Adds the .is-visible class to every .reveal element as it scrolls into view. */
function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
}

import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import eveningPhoto from "../assets/adhiraj-vanda-evening.jpeg";
import portraitPhoto from "../assets/adhiraj-vanda-portrait.jpeg";
import celebrationPhoto from "../assets/vanda-celebration.jpeg";
import roadsidePhoto from "../assets/adhiraj-roadside.jpeg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Love, in Its Own Time — Adhiraj & Vanda" },
      {
        name: "description",
        content:
          "A photo-led celebration of Adhiraj and Vanda, and a love story that lives beyond a 31-year age difference.",
      },
      { property: "og:title", content: "Love, in Its Own Time — Adhiraj & Vanda" },
      {
        property: "og:description",
        content:
          "A tender, one-of-a-kind celebration of Adhiraj and Vanda's love story.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const moments = [
  {
    image: eveningPhoto,
    width: 1280,
    height: 963,
    alt: "Adhiraj and Vanda together beneath the lights at an evening celebration",
    title: "A night in their own light",
    note: "Two people, one lovely frame",
    className: "moment-card--wide",
  },
  {
    image: celebrationPhoto,
    width: 731,
    height: 1600,
    alt: "A joyful celebration filled with balloons and laughter",
    title: "Joy, caught mid-laugh",
    note: "The happiest kind of color",
    className: "moment-card--celebration",
  },
  {
    image: roadsidePhoto,
    width: 1280,
    height: 963,
    alt: "Adhiraj pausing beside a classic motorcycle",
    title: "A little room for adventure",
    note: "His chapter, still unfolding",
    className: "moment-card--roadside",
  },
];

function Index() {
  const [noteOpen, setNoteOpen] = useState(false);

  return (
    <main className="love-page" id="top">
      <div className="topline">
        <span className="topline__ornament" aria-hidden="true">✳</span>
        A LOVE STORY THAT NEVER ASKED THE CALENDAR FOR PERMISSION
        <span className="topline__ornament" aria-hidden="true">✳</span>
      </div>

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Adhiraj and Vanda, back to top">
          <span>Adhiraj</span>
          <span className="wordmark__amp">&</span>
          <span>Vanda</span>
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#story">Their story</a>
          <a href="#moments">Little moments</a>
          <a href="#note">A note for them</a>
        </nav>
        <a className="header-heart" href="#note" aria-label="Go to the love note">♡</a>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span /> A little love, a lot of courage</p>
          <h1 id="hero-title">
            Love, in
            <br />
            <em>its own</em> time.
          </h1>
          <p className="hero-deck">
            The world can count the years between them. They get to count the
            ways a heart feels understood.
          </p>
          <div className="hero-gap-note">
            <span className="hero-gap-note__number">31</span>
            <span className="hero-gap-note__copy">
              <strong>years apart</strong>
              <span>Vanda is older. Their story is theirs.</span>
            </span>
          </div>
          <div className="hero-actions">
            <a className="button button--primary" href="#story">
              Wander into their story <span aria-hidden="true">↘</span>
            </a>
            <a className="text-link" href="#moments">See the little moments</a>
          </div>
          <div className="hero-signoff" aria-label="Made with love">
            <span className="hero-signoff__line" />
            <span>made with love, for love</span>
          </div>
        </div>

        <div className="hero-art" aria-label="A portrait of Adhiraj and Vanda together">
          <div className="hero-art__halo" aria-hidden="true" />
          <div className="hero-photo-frame">
            <img
              className="hero-photo"
              src={portraitPhoto}
              alt="Adhiraj and Vanda smiling together at an evening celebration"
              fetchPriority="high"
              decoding="async"
              width={963}
              height={1280}
            />
            <span className="hero-photo-frame__caption">one of their lovely chapters</span>
          </div>
          <div className="photo-seal" aria-hidden="true">
            <span>one</span>
            <span>shared</span>
            <span>universe</span>
            <span className="photo-seal__heart">♡</span>
          </div>
          <span className="hero-art__spark hero-art__spark--one" aria-hidden="true">✳</span>
          <span className="hero-art__spark hero-art__spark--two" aria-hidden="true">✧</span>
        </div>
        <a className="scroll-cue" href="#story">
          <span className="scroll-cue__dot" />
          keep going, there is more to love
        </a>
      </section>

      <section className="story-section section-shell" id="story" aria-labelledby="story-title">
        <div className="section-kicker"><span>01</span> THE LOVELY MATH OF IT ALL</div>
        <div className="story-grid">
          <div className="story-intro">
            <h2 id="story-title">Thirty-one years.<br /><em>One very own</em> kind of forever.</h2>
            <p>
              At 18, Adhiraj is Vanda’s English student; she is 49. They say
              they used to flirt in the classroom. That beginning carries a
              31-year age gap and a teacher-student dynamic—part of their
              story, and something that deserves honesty, care, and clear
              boundaries.
            </p>
            <p>
              Numbers can describe their difference, but not the whole of
              their connection. Any love story is healthiest when both people
              can choose freely, with mutual respect and boundaries.
            </p>
            <a className="text-link text-link--wine" href="#moments">
              A few pages from their album <span aria-hidden="true">→</span>
            </a>
          </div>

          <aside className="age-card" aria-label="Their age difference">
            <span className="age-card__eyebrow">the number everyone notices</span>
            <span className="age-card__number">31</span>
            <span className="age-card__years">years</span>
            <span className="age-card__divider" aria-hidden="true">✳</span>
            <p>Vanda is older than Adhiraj by 31 years.</p>
            <span className="age-card__footnote">Their hearts keep their own time.</span>
          </aside>
        </div>

        <div className="story-ribbon" aria-label="Their story in three thoughts">
          <div><span>01</span><strong>Different beginnings</strong></div>
          <span className="story-ribbon__flower" aria-hidden="true">✳</span>
          <div><span>02</span><strong>A shared now</strong></div>
          <span className="story-ribbon__flower" aria-hidden="true">✳</span>
          <div><span>03</span><strong>More chapters ahead</strong></div>
        </div>
      </section>

      <section className="quote-band" aria-label="A thought about their love">
        <span className="quote-band__mark" aria-hidden="true">“</span>
        <p>Some hearts meet outside the margins.<br /><em>That is where the best stories begin.</em></p>
        <span className="quote-band__caption">a little truth about Adhiraj & Vanda</span>
      </section>

      <section className="moments-section section-shell" id="moments" aria-labelledby="moments-title">
        <div className="moments-heading">
          <div>
            <div className="section-kicker"><span>02</span> A FEW FRAMES, A WHOLE FEELING</div>
            <h2 id="moments-title">Little moments,<br /><em>kept close.</em></h2>
          </div>
          <p>Not a timeline. Not a highlight reel.<br />Just a few bright pieces of their orbit.</p>
        </div>
        <div className="moments-grid">
          {moments.map((moment, index) => (
            <figure className={`moment-card ${moment.className}`} key={moment.title}>
              <div className="moment-card__image-wrap">
                <img
                  src={moment.image}
                  alt={moment.alt}
                  loading="lazy"
                  decoding="async"
                  width={moment.width}
                  height={moment.height}
                />
                <span className="moment-card__index">0{index + 1}</span>
              </div>
              <figcaption>
                <span>{moment.note}</span>
                <strong>{moment.title}</strong>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="moments-footnote"><span aria-hidden="true">♡</span> Four photographs. More love than pixels can hold.</p>
      </section>

      <section className="note-section" id="note" aria-labelledby="note-title">
        <div className="note-section__ornament" aria-hidden="true">✳</div>
        <div className="note-card">
          <p className="eyebrow eyebrow--center"><span /> FOR ADHIRAJ & VANDA <span /></p>
          <h2 id="note-title">A little note<br /><em>for the two of you.</em></h2>
          <p className="note-card__intro">
            Some things are better said slowly. This one is waiting just inside.
          </p>
          <button
            className="button button--primary note-button"
            type="button"
            aria-expanded={noteOpen}
            aria-controls="love-note"
            onClick={() => setNoteOpen((open) => !open)}
          >
            {noteOpen ? "Fold the note" : "Open your little love note"}
            <span aria-hidden="true">{noteOpen ? "↑" : "♡"}</span>
          </button>
          {noteOpen && (
            <div className="love-note" id="love-note">
              <span className="love-note__salutation">Dear Vanda & Adhiraj,</span>
              <p>
                May your story always be bigger than the arithmetic, softer
                than the noise around it, and full of the joy that finds its
                way into every photograph.
              </p>
              <p>Here is to every chapter still waiting to be written.</p>
              <span className="love-note__signoff">With all the love in the world <span aria-hidden="true">♡</span></span>
            </div>
          )}
          <span className="note-card__seal" aria-hidden="true">♡</span>
        </div>
      </section>

      <footer className="site-footer">
        <a className="wordmark wordmark--footer" href="#top" aria-label="Adhiraj and Vanda, back to top">
          <span>Adhiraj</span><span className="wordmark__amp">&</span><span>Vanda</span>
        </a>
        <p>Made from four frames and a thousand unwritten chapters.</p>
        <a href="#top" className="back-to-top">Back to the beginning ↑</a>
      </footer>
    </main>
  );
}
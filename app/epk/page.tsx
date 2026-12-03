import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import { todayInUk } from "../media-kit/media-kit-data";
import { EPK, EPK_DIR, EPK_EMAIL } from "./epk-data";
import EpkEffects from "./EpkEffects";
import "./epk.css";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Press Kit (EPK) | Celtic Worship",
  description:
    "Electronic press kit for Celtic Worship: audience figures, live show, tech rider, stage plot, input list, biography, press photos and logo.",
  alternates: { canonical: "/epk" },
};

const img = (name: string) => `${EPK_DIR}/img/${name}.jpg`;
const file = (name: string) => `${EPK_DIR}/files/${name}`;

export default function EpkPage() {
  const showGig = EPK.gig.date >= todayInUk();
  const quotes = EPK.quotes.filter((q) => q.t);
  const [lead, ...moreQuotes] = quotes;

  return (
    <div className="site-shell">
      <SiteHeader />
      <main className="epk">
        <div className="epk-warmth" aria-hidden="true" />
        <div className="epk-grain" aria-hidden="true" />

        <header className="hero">
          {/* eslint-disable-next-line @next/next/no-img-element -- full-bleed hero with CSS drift */}
          <img src={img("hero")} alt="" fetchPriority="high" />
          <div className="v" />
          <div className="in">
            <p className="eyebrow epk-kicker">Electronic press kit &middot; Scotland &middot; 2026</p>
            <h1>
              <span>{EPK.artist}</span>
            </h1>
            <p className="tl">{EPK.line}</p>
            <nav className="acts" aria-label="Press kit">
              <a
                className="btn s"
                href={`https://www.youtube.com/watch?v=${EPK.video.id}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Watch
              </a>
              <a className="btn" href={EPK.links.spotify} target="_blank" rel="noopener noreferrer">
                Listen
              </a>
              <a className="btn" href="#downloads">
                Downloads
              </a>
              <a className="btn" href={`mailto:${EPK_EMAIL}`}>
                Booking
              </a>
            </nav>
          </div>
        </header>

        <div className="insc">
          {/* eslint-disable-next-line @next/next/no-img-element -- parallax background */}
          <img src={img("live")} alt="" loading="lazy" />
          <div className="in">
            <div className="wrap">
              <span className="eyebrow">Audience</span>
              <div className="figs">
                {EPK.figs.map((f) => (
                  <div className="fig" key={f.k} data-count={f.v}>
                    <div className="v">
                      <span data-num>{f.v}</span>
                      <em>{f.sup}</em>
                    </div>
                    <div className="k">{f.k}</div>
                    <div className="s">{f.s}</div>
                  </div>
                ))}
              </div>
              <div className="fignote">{EPK.figNote}</div>
            </div>
          </div>
        </div>

        {showGig ? (
          <div className="gigband">
            <div className="wrap gig">
              <div className="gd">
                <span className="gday">{EPK.gig.day}</span>
                <span className="gmo">{EPK.gig.month}</span>
              </div>
              <div className="gt">
                <span className="eyebrow">Next headline show</span>
                <span className="gv">{EPK.gig.venue}</span>
                <span className="gn">{EPK.gig.note}</span>
              </div>
              <a
                className="btn s"
                href={EPK.gig.url}
                target="_blank"
                rel="noopener noreferrer"
                data-banner-id="epk-next-show"
              >
                Tickets
              </a>
            </div>
          </div>
        ) : null}

        <section>
          <div className="wrap">
            <div className="two">
              <div>
                <span className="eyebrow">Who they are</span>
                <h2>
                  Seven players,
                  <br />
                  one room
                </h2>
                <p>{EPK.lede}</p>
              </div>
              <div>
                <span className="eyebrow">Recent</span>
                <ul className="list">
                  {EPK.recent.map((r) => (
                    <li key={r.t}>
                      <span>{r.t}</span>
                      <span className="y">{r.y}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap">
            <span className="eyebrow">The seven</span>
            <div className="strip">
              {EPK.members.map(([name, role, key]) => (
                <figure key={name}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- small fixed portraits */}
                  <img src={img(key)} alt={name} loading="lazy" width={480} height={640} />
                  <span className="lab">
                    <span className="cn">{name}</span>
                    <span className="cr">{role}</span>
                  </span>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="live">
          <div className="wrap">
            <span className="eyebrow">The live show</span>
            <h2>What a promoter is buying</h2>
            <div className="spine">
              <div className="livecopy">
                {EPK.liveBody.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                <table className="spec">
                  <tbody>
                    {EPK.spec.map(([k, v]) => (
                      <tr key={k}>
                        <td>{k}</td>
                        <td>{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div>
                <span className="eyebrow">{EPK.channels.length} channels</span>
                <ol className="chan">
                  {EPK.channels.map((c, i) => (
                    <li key={c}>
                      <span className="n">{i + 1}</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ol>
                <p className="specnote">{EPK.specNote}</p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="two">
              <div>
                <span className="eyebrow">Biography</span>
                {EPK.bio.map((p) => (
                  <p key={p} className="biop">
                    {p}
                  </p>
                ))}
              </div>
              <div>
                <span className="eyebrow">Discography</span>
                <ul className="list">
                  {EPK.disco.map(([y, t]) => (
                    <li key={t}>
                      <span>{t}</span>
                      <span className="y">{y}</span>
                    </li>
                  ))}
                </ul>
                <div className="press">
                  <span className="eyebrow">Press</span>
                  {lead ? (
                    <figure>
                      <blockquote className="pull">{lead.t}</blockquote>
                      <figcaption className="pullsrc">
                        {lead.s} <span>{lead.c}</span>
                      </figcaption>
                    </figure>
                  ) : null}
                  <div className="rating">
                    <span className="rv">{EPK.rating.v}</span>
                    <span className="rs">
                      {EPK.rating.s} <em>{EPK.rating.c}</em>
                    </span>
                  </div>
                  {moreQuotes.map((q) => (
                    <figure key={q.t} className="more">
                      <blockquote className="pull">{q.t}</blockquote>
                      <figcaption className="pullsrc">
                        {q.s} <span>{q.c}</span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="downloads" className="last">
          <div className="wrap">
            <div className="two">
              <div>
                <span className="eyebrow">Downloads</span>
                <ul className="dl">
                  {EPK.downloads.map(([label, kind, name]) => (
                    <li key={name}>
                      {kind === "ZIP" ? (
                        <a href={file(name)} download>
                          {label}
                          <span className="g">{kind}</span>
                        </a>
                      ) : (
                        <a href={file(name)} target="_blank" rel="noopener">
                          {label}
                          <span className="g">{kind}</span>
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
                <p className="mknote">
                  More photos, gig slides and posters are in our <Link href="/media-kit">media kit</Link>.
                </p>
              </div>
              <div>
                <span className="eyebrow">Booking</span>
                <div className="mailwrap">
                  <a className="mail" href={`mailto:${EPK_EMAIL}`}>
                    {EPK_EMAIL}
                  </a>
                </div>
                <p className="rights">{EPK.rights}</p>
              </div>
            </div>
          </div>
        </section>
        <EpkEffects />
      </main>
    </div>
  );
}

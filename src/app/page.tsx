import Compose from "@/components/Compose";
import Keys from "@/components/Keys";
import Reveal from "@/components/Reveal";
import ScrollWords from "@/components/ScrollWords";
import Stream from "@/components/Stream";
import NowLine from "@/components/NowLine";
import {
  certifications,
  experiments,
  path,
  profile,
  tools,
} from "@/data/profile";
import { getGithubStats, getLeetcodeStats } from "@/lib/stats";

const handArrow = (
  <svg viewBox="0 0 64 40" aria-hidden="true">
    <path pathLength={1} d="M2 4C30 4 52 14 56 34M56 34l-9-6M56 34l3-10" />
  </svg>
);

export default async function Home() {
  const [gh, lc] = await Promise.all([getGithubStats(), getLeetcodeStats()]);
  const [first, ...rest] = profile.name.split(" ");

  let streak = 0;
  if (gh) {
    for (let i = gh.days.length - 1; i >= 0 && gh.days[i].count > 0; i--)
      streak++;
  }

  return (
    <main id="main">
      <section
        className="hero"
        id="top"
        data-c="#2236e8,#00d4ff,#9b5cff"
      >
        <h1>
          <span className="w">
            <span>{first}</span>
          </span>{" "}
          <span className="w">
            <span>{rest.join(" ")}</span>
          </span>
        </h1>
        <Stream text={profile.intro} />
        <NowLine lines={[...profile.now]} />
        <Reveal className="hand rv" style={{ marginTop: 30 }}>
          scroll, it branches
          {handArrow}
        </Reveal>
      </section>

      <section className="about" id="about" data-c="#6a22e0,#ff3da8,#2ad4ff">
        <ScrollWords text={profile.approach} />
      </section>

      <section id="work">
        {experiments.map((e, i) => (
          <article className="proj" key={e.id} data-c={e.colors}>
            <div className="mono">
              {e.id} · {e.meta}
            </div>
            <h2>{e.title}</h2>
            {i === 0 && (
              <Reveal className="hand rv" style={{ marginTop: 14 }}>
                start here
                <span style={{ transform: "scaleX(-1)", display: "inline-flex" }}>
                  {handArrow}
                </span>
              </Reveal>
            )}
            <p>{e.blurb}</p>
            <div className="stackrow mono">
              {e.stack.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
            {e.href ? (
              <a
                className="go mono"
                href={e.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {e.hrefLabel}
              </a>
            ) : (
              <span className="nolink mono">built at {e.meta.split(" · ")[0]}</span>
            )}
          </article>
        ))}
      </section>

      <section className="path" id="path" data-c="#1747e6,#00e0c0,#ff4fd8">
        <Reveal className="mono rv">path</Reveal>
        <Reveal as="h2" className="rv">Where I have worked and studied.</Reveal>
        {path.map((p) => (
          <Reveal className="prow rv" key={p.title}>
            <div className="mono">{p.when}</div>
            <div>
              <h3>{p.title}</h3>
              <p>{p.sub}</p>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="keys" id="keys" data-c="#6b25e8,#00e0c0,#ff4fa0">
        <Reveal className="mono rv">tools</Reveal>
        <Reveal as="h2" className="rv">Keys I reach for.</Reveal>
        <Keys tools={tools} />
        <Reveal className="hand rv" id="pressme">
          press me, or type on your keyboard
          <span style={{ transform: "scaleY(-1)", display: "inline-flex" }}>
            {handArrow}
          </span>
        </Reveal>
        <Reveal className="certs rv">
          {certifications.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </Reveal>
      </section>

      <section
        className="telem"
        id="activity"
        data-c="#0f7bd8,#ffe14a,#ff5a7a"
      >
        <Reveal className="mono rv">activity · live from GitHub and LeetCode</Reveal>
        <Reveal as="h2" className="rv">Shipping, in public.</Reveal>
        {gh ? (
          <>
            <div
              className="tgrid"
              role="img"
              aria-label={`${gh.lastYear} GitHub contributions in the last year`}
            >
              {Array.from({ length: gh.startOffset }, (_, i) => (
                <i key={`pad-${i}`} className="pad" />
              ))}
              {gh.days.map((d) => (
                <i
                  key={d.date}
                  data-l={d.level}
                  title={`${d.date}: ${d.count} contribution${d.count === 1 ? "" : "s"}`}
                />
              ))}
            </div>
            <div className="mono">last 26 weeks · each square is one day</div>
          </>
        ) : (
          <p className="mono" style={{ marginTop: 24 }}>
            GitHub activity is unavailable right now.
          </p>
        )}
        <Reveal className="tstats rv">
          {gh && (
            <div className="mono">
              <b>{gh.lastYear}</b>contributions in the last year
            </div>
          )}
          {gh && streak > 0 && (
            <div className="mono">
              <b>{streak}</b>day streak
            </div>
          )}
          {gh?.repos != null && (
            <div className="mono">
              <b>{gh.repos}</b>public repositories
            </div>
          )}
          {lc && (
            <div className="mono">
              <b>{lc.solved}</b>LeetCode problems solved
            </div>
          )}
          {lc?.rating != null && (
            <div className="mono">
              <b>{lc.rating}</b>contest rating
            </div>
          )}
        </Reveal>
        <div className="srclinks mono">
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={profile.links.leetcode} target="_blank" rel="noopener noreferrer">
            LeetCode
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </section>

      <section className="merge" id="contact" data-c="#1747e6,#00e0c0,#ff4fd8">
        <Reveal className="mono rv" style={{ marginBottom: 22 }}>
          ship to production
        </Reveal>
        <Reveal as="h2" className="rv ch">
          Let&apos;s talk about the work.
        </Reveal>
        <Compose />
        <a className="mail" style={{ fontSize: 20, marginTop: 22, border: 0 }} href={`mailto:${profile.email}`}>
          or write to {profile.email}
        </a>
        <Reveal className="mono rv" style={{ marginTop: 24 }}>
          Replies within a day · open to AI engineering conversations
        </Reveal>
      </section>
    </main>
  );
}

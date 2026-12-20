import { useEffect, useState } from 'react';

/* Hero artwork chosen by Gift: Hero 2, ROOK close-up in Grav-Canyon.
   Alternates kept in public/images/options/:
   hero-option-1-cast-lineup.webp
   hero-option-3-two-worlds.webp */
const HERO_IMAGE = '/images/hero-rook-canyon.webp';
const YOUTUBE_URL = 'https://www.youtube.com/@PlayParallax';

type CastMember = {
  real: string;
  avatar: string;
  role: string;
  hook: string;
  detail: string;
  img: string;
  group: 'heroes' | 'helix';
  accent: string;
};

const CAST: CastMember[] = [
  { real: 'Kai Mercer, 19', avatar: 'ROOK', role: 'Terrace scavenger. Fixes other people\u2019s rigs for soup.', hook: 'Trusts the game more than people.', detail: 'One patched teal jacket, one amber visor lens, one grav-bike held together by tape. The first Shardrunner to understand the founder\u2019s contest is not about speed.', img: '/images/cast/rook.jpg', group: 'heroes', accent: '#ffb347' },
  { real: 'Nova Reyes, 20', avatar: 'VALE', role: 'Archivist who memorised the founder\u2019s journals.', hook: 'Keeps secrets \u201cfor your own good.\u201d', detail: 'Rival first, ally second. Her floating index cards carry everything Elias Vane ever wrote, including the parts Helix would pay to erase.', img: '/images/cast/vale.jpg', group: 'heroes', accent: '#c77dff' },
  { real: 'Juno Park, 21', avatar: 'JUNKYARD', role: 'Mechanic. Builds vehicles out of scrap and spite.', hook: 'Jokes when scared.', detail: 'Orange exosuit, two mechanical tool arms, zero patience for corporate engineering. If it moves, Juno can make it move faster.', img: '/images/cast/junkyard.jpg', group: 'heroes', accent: '#ff8c42' },
  { real: 'Zara Okonkwo, 23', avatar: 'KESTREL', role: 'Former Helix security, now rogue.', hook: 'Acts before talking.', detail: 'Falcon hood, twin energy blades, and a past inside Helix Tower she does not discuss. She knows how the Uniforms think because she trained beside them.', img: '/images/cast/kestrel.jpg', group: 'heroes', accent: '#ff4d6d' },
  { real: 'Milo Varga, 17', avatar: 'PIP', role: 'Drone pilot and comic heart, with Biscuit.', hook: 'Livestreams things he should not.', detail: 'Mint hoodie, round drone, no fear and less timing. Pip\u2019s stream catches everything, including the moment that costs Kai the first shard.', img: '/images/cast/pip.jpg', group: 'heroes', accent: '#7bf1c8' },
  { real: 'Mara Voss, 40s', avatar: 'CEO, HELIX DYNAMICS', role: 'Wants PARALLAX paywalled and full of advertising.', hook: 'Never raises her voice.', detail: 'White suit, gold helix pin, total calm. Mara does not need to win the contest if she can buy, bury or outlaw everyone playing it.', img: '/images/cast/mara-voss.jpg', group: 'helix', accent: '#f5d67b' },
  { real: 'Identity unknown', avatar: 'SABLE', role: 'Mercenary avatar. Sells Shardrunner locations to Helix.', hook: 'One red eye line. No face. No loyalty.', detail: 'A black mask, a coiled energy whip, and a price for every secret in PARALLAX. Nobody knows who logs in behind SABLE.', img: '/images/cast/sable.jpg', group: 'helix', accent: '#ff3355' },
  { real: 'Elias Vane', avatar: 'THE CARTOGRAPHER', role: 'The vanished founder, seen in recordings and memory replays.', hook: 'Hid the shards where he was afraid to look.', detail: 'Seven years gone and still running the world he built. Every shard is one of his regrets, turned into a test.', img: '/images/cast/cartographer.jpg', group: 'helix', accent: '#ffb347' },
  { real: 'Archive AI', avatar: 'THE INDEX', role: 'Guardian of the founder\u2019s journals.', hook: 'A curious child made of light and paper.', detail: 'Golden, barefoot, dissolving into pages. The Index remembers everything Vane wrote and asks the questions nobody wants answered.', img: '/images/cast/the-index.jpg', group: 'helix', accent: '#ffe9a8' },
  { real: 'Helix Dynamics', avatar: 'THE UNIFORMS', role: 'An identical white-and-gold corporate army.', hook: 'They turn their heads in unison.', detail: 'No names, no numbers, no faces. When Helix floods a zone, the Uniforms arrive as one wall, moving as one mind.', img: '/images/cast/uniform.jpg', group: 'helix', accent: '#e8e4d8' },
];

const ZONES = [
  { name: 'Neon Bazaar', desc: 'The beating market heart of PARALLAX, under a scoreboard tower that has never shown a name.', img: '/images/world/neon-bazaar.jpg' },
  { name: 'Grav-Canyon', desc: 'Amber loop tracks, floating rocks, upward waterfalls and a race nobody wins going forward.', img: '/images/world/grav-canyon.jpg' },
  { name: 'Memory Theatre', desc: 'Red velvet seats and golden holograms of rooms that no longer exist.', img: '/images/world/memory-theatre.jpg' },
  { name: 'Sky Archipelago', desc: 'A crashed airship hideout strung between floating islands at permanent sunset.', img: '/images/world/sky-archipelago.jpg' },
  { name: 'Sunken Arcade', desc: 'The buggy first build of PARALLAX, drowned in coral and pixel hearts.', img: '/images/world/sunken-arcade.jpg' },
  { name: 'Helix Tower', desc: 'White, gold and identical. The corporation that wants your second life paywalled.', img: '/images/world/helix-tower.jpg' },
  { name: 'Vault of Signals', desc: 'Five pedestals, five colours, one constellation door. It opens for the Prime Key only.', img: '/images/world/vault-of-signals.jpg' },
];

const SHARDS = [
  { name: 'Shard of Return', colour: 'Teal', hex: '#2ee6c8', test: 'A race everyone loses by going forward. The finish is behind the start.', ep: 'Episode 2' },
  { name: 'Shard of the Unsent Message', colour: 'Amber', hex: '#ffb347', test: 'Deliver a message the founder never sent, without opening it.', ep: 'Episode 5' },
  { name: 'Shard of the Broken Duet', colour: 'Magenta', hex: '#ff4fd8', test: 'Finish a two-player performance with a stranger. Solo players fail.', ep: 'Episode 7' },
  { name: 'Shard of the First Build', colour: 'Violet', hex: '#9d6bff', test: 'Survive the original, broken PARALLAX exactly as it first shipped.', ep: 'Episode 9' },
  { name: 'Shard of Letting Go', colour: 'White-gold', hex: '#ffe9a8', test: 'Win by giving away your best item, and meaning it.', ep: 'Episode 11' },
];

const EPISODES = [
  { n: 1, title: 'The Broadcast', log: 'A dead founder speaks on every screen, and Kai enters the first race on a bike held together by tape.', img: '/images/episodes/kf13-catch.jpg', status: 'In production' },
  { n: 2, title: 'Backwards', log: 'Kai races the Grav-Canyon in reverse for the Shard of Return, and SABLE sells his name to Helix.', shard: true },
  { n: 3, title: 'The Offer', log: 'Mara Voss offers money and a real apartment. Kai refuses, and his Terrace block loses power.' },
  { n: 4, title: 'Vale', log: 'A Neon Bazaar ambush turns a rivalry into an alliance neither of them trusts yet.' },
  { n: 5, title: 'The Unsent Message', log: 'In the Memory Theatre, a sealed message tests everyone who carries it.', shard: true },
  { n: 6, title: 'Uniforms', log: 'Helix floods the Bazaar, Juno\u2019s vehicle debuts, and a livestream gives away the hideout.' },
  { n: 7, title: 'The Broken Duet', log: 'Kai and Nova must finish a performance together, then meet offline for the first time.', shard: true },
  { n: 8, title: 'Loyalty', log: 'Zara is taken in the real world. The rescue has to happen in both.' },
  { n: 9, title: 'The First Build', log: 'The Sunken Arcade holds the fourth shard, and evidence the founder may not be dead.', shard: true },
  { n: 10, title: 'Sable', log: 'A betrayal in the dark, and a shard changes hands.' },
  { n: 11, title: 'Letting Go', log: 'The final shard is won by giving something away. The Vault opens.', shard: true },
  { n: 12, title: 'The Prime Key', log: 'Inside the Vault, Kai faces Voss\u2019s contract and decides what PARALLAX becomes.' },
];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M8 5v14l11-7z" /></svg>
);

export default function App() {
  const [tab, setTab] = useState<'heroes' | 'helix'>('heroes');
  const [open, setOpen] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  useReveal();

  return (
    <div className="page">
      <header className="nav">
        <a className="logo" href="#top" aria-label="THE LAST LOGIN home">
          <img src="/images/profile-icon.jpg" alt="" />
          <span>THE LAST LOGIN</span>
        </a>
        <button className="burger" aria-label="Toggle menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>
          <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z" /></svg>
        </button>
        <nav className={menu ? 'links open' : 'links'} onClick={() => setMenu(false)}>
          <a href="#story">Story</a>
          <a href="#cast">Cast</a>
          <a href="#world">World</a>
          <a href="#shards">Shards</a>
          <a href="#episodes">Episodes</a>
          <a className="btn btn-small" href={YOUTUBE_URL} target="_blank" rel="noreferrer"><PlayIcon /> Watch on YouTube</a>
        </nav>
      </header>

      <section className="hero" id="top" style={{ backgroundImage: `url(${HERO_IMAGE})` }}>
        <div className="hero-shade" />
        <div className="hero-inner reveal">
          <p className="kicker">An original animated series</p>
          <h1>THE LAST<br />LOGIN</h1>
          <p className="tagline">In 2051, everyone lives twice.</p>
          <p className="hero-sub">
            Five Signal Shards are hidden inside PARALLAX. Assemble them, open the Vault,
            and the Prime Key gives you total control of the world everyone lives in.
            A broke scavenger named Kai just became the Shardrunner nobody expected.
          </p>
          <div className="cta-row">
            <a className="btn" href={YOUTUBE_URL} target="_blank" rel="noreferrer"><PlayIcon /> Subscribe on YouTube</a>
            <a className="btn btn-ghost" href="#cast">Meet the Shardrunners</a>
          </div>
          <ul className="stats" aria-label="Series facts">
            <li><strong>12</strong><span>Episodes</span></li>
            <li><strong>5</strong><span>Signal Shards</span></li>
            <li><strong>1</strong><span>Prime Key</span></li>
            <li><strong>Weekly</strong><span>New episode</span></li>
          </ul>
        </div>
      </section>

      <main>
        <section id="story" className="section reveal">
          <p className="kicker">The story</p>
          <h2>Two lives. One contest.</h2>
          <p className="lede">
            In 2051 everyone lives twice: once in the flooded Terraces of Neo-Warsaw, and once
            inside PARALLAX. When its vanished founder hides five Signal Shards in the world and
            offers control of PARALLAX to whoever finds them, a broke scavenger named Kai becomes
            the Shardrunner nobody expected.
          </p>
          <p className="lede">
            THE LAST LOGIN is an original animated series. Season 1: 12 episodes, five shards,
            one corporation that wants your second life paywalled.
          </p>
          <div className="two-worlds">
            <article className="world-card">
              <img src="/images/world/terraces.jpg" alt="The Terraces, stacked container homes above flood water in Neo-Warsaw" loading="lazy" />
              <div>
                <h3>The Terraces</h3>
                <p>Real life, 2051. Heat, flooding and rationed power. Stacked container homes above black water, cable lifts, rain that never quite stops. Kai fixes rigs here for soup.</p>
              </div>
            </article>
            <article className="world-card">
              <img src="/images/world/neon-bazaar.jpg" alt="The Neon Bazaar inside PARALLAX, teal and magenta marketplace" loading="lazy" />
              <div>
                <h3>PARALLAX</h3>
                <p>The second life. Work, learning, racing, everything, in saturated teal, magenta and amber. It is also the board the founder\u2019s contest is played on.</p>
              </div>
            </article>
          </div>
          <figure className="wide-figure">
            <img src="/images/episodes/kf03-broadcast.jpg" alt="Kai watches the Cartographer broadcast on every screen in his container home" loading="lazy" />
            <figcaption>Episode 1, \u201cThe Broadcast\u201d: every screen in both worlds says the same thing at once.</figcaption>
          </figure>
        </section>

        <section id="cast" className="section reveal">
          <p className="kicker">The cast</p>
          <h2>Shardrunners and the people hunting them</h2>
          <div className="tabs" role="tablist" aria-label="Cast filter">
            <button role="tab" aria-selected={tab === 'heroes'} className={tab === 'heroes' ? 'tab active' : 'tab'} onClick={() => setTab('heroes')}>The Shardrunners</button>
            <button role="tab" aria-selected={tab === 'helix'} className={tab === 'helix' ? 'tab active' : 'tab'} onClick={() => setTab('helix')}>Helix &amp; Others</button>
          </div>
          <div className="cast-grid">
            {CAST.filter((c) => c.group === tab).map((c) => (
              <article key={c.avatar} className={open === c.avatar ? 'cast-card open' : 'cast-card'} style={{ ['--accent' as string]: c.accent }}>
                <button className="cast-head" onClick={() => setOpen(open === c.avatar ? null : c.avatar)} aria-expanded={open === c.avatar}>
                  <img src={c.img} alt={`${c.avatar} character design`} loading="lazy" />
                  <span className="cast-names">
                    <span className="avatar-name">{c.avatar}</span>
                    <span className="real-name">{c.real}</span>
                  </span>
                  <span className="cast-toggle" aria-hidden="true">{open === c.avatar ? '\u2212' : '+'}</span>
                </button>
                <p className="cast-role">{c.role}</p>
                <p className="cast-hook">{c.hook}</p>
                {open === c.avatar && <p className="cast-detail">{c.detail}</p>}
              </article>
            ))}
          </div>
        </section>

        <section id="world" className="section reveal">
          <p className="kicker">The world</p>
          <h2>Zones of PARALLAX</h2>
          <div className="zone-scroll">
            {ZONES.map((z) => (
              <article className="zone-card" key={z.name}>
                <img src={z.img} alt={z.name} loading="lazy" />
                <h3>{z.name}</h3>
                <p>{z.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="shards" className="section reveal">
          <p className="kicker">The quest</p>
          <h2>Five Signal Shards</h2>
          <p className="lede">Each shard tests one of the founder\u2019s regrets, not just your skill. Assemble all five and the Vault of Signals opens.</p>
          <div className="shard-layout">
            <div className="shard-list">
              {SHARDS.map((s, i) => (
                <article className="shard-card" key={s.name} style={{ ['--shard' as string]: s.hex }}>
                  <span className="shard-chip" aria-hidden="true" />
                  <div>
                    <h3>{i + 1}. {s.name}</h3>
                    <p>{s.test}</p>
                    <p className="shard-meta">{s.colour} shard &middot; {s.ep}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="shard-art">
              <img src="/images/props/signal-shards.jpg" alt="The five Signal Shards" loading="lazy" />
              <img src="/images/props/prime-key.jpg" alt="The Prime Key" loading="lazy" />
              <p>The five shards, and the Prime Key they unlock: total admin control of PARALLAX.</p>
            </div>
          </div>
        </section>

        <section className="section reveal" aria-label="Scoreboard">
          <p className="kicker">The scoreboard</p>
          <h2>No Shardrunner has scored. Yet.</h2>
          <div className="scoreboard" role="img" aria-label="Blank scoreboard with five empty rows and five coloured shard icons">
            <div className="sb-head">
              <span>SHARDRUNNER</span>
              <span className="sb-shards">
                {SHARDS.map((s) => <span key={s.name} className="sb-dot" style={{ background: s.hex, boxShadow: `0 0 12px ${s.hex}` }} />)}
              </span>
            </div>
            {[1, 2, 3, 4, 5].map((r) => (
              <div className="sb-row" key={r}>
                <span className="sb-rank">{r}</span>
                <span className="sb-name" />
                <span className="sb-dots">{SHARDS.map((s) => <span key={s.name} className="sb-dot empty" />)}</span>
              </div>
            ))}
          </div>
          <p className="lede center">Seven years empty. Episode 1 is where that starts to change.</p>
        </section>

        <section id="episodes" className="section reveal">
          <p className="kicker">Season 1</p>
          <h2>Episodes</h2>
          <ol className="timeline">
            {EPISODES.map((e) => (
              <li key={e.n} className={e.shard ? 'ep shard-ep' : 'ep'}>
                <span className="ep-marker" aria-hidden="true">{e.shard ? '\u25c6' : e.n}</span>
                <div className="ep-body">
                  <h3>Episode {e.n}: {e.title}</h3>
                  <p>{e.log}</p>
                  <p className="ep-status">{e.status ?? 'Coming weekly'}{e.shard ? ' \u00b7 Shard episode' : ''}</p>
                  {e.img && <img className="ep-img" src={e.img} alt="ROOK catches Pip mid-air in Episode 1" loading="lazy" />}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section watch reveal">
          <div className="watch-grid">
            <img src="/images/episodes/ep01-thumbnail-a.jpg" alt="Episode 1 thumbnail: ROOK catches Pip, text reads Save him or win" loading="lazy" />
            <div>
              <p className="kicker">Watch</p>
              <h2>He lost the race on purpose</h2>
              <p className="lede">Episode 1, \u201cThe Broadcast\u201d, is in production now. New episode every week on YouTube.</p>
              <a className="btn" href={YOUTUBE_URL} target="_blank" rel="noreferrer"><PlayIcon /> @PlayParallax on YouTube</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <img src="/images/profile-icon.jpg" alt="" />
        <p className="footer-title">THE LAST LOGIN</p>
        <p>An original animated series. New episode every week.</p>
        <a href={YOUTUBE_URL} target="_blank" rel="noreferrer">youtube.com/@PlayParallax</a>
      </footer>
    </div>
  );
}

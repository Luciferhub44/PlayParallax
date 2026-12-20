import { useEffect, useRef, useState } from 'react';

/* Hero artwork chosen by Gift: Hero 2, ROOK close-up in Grav-Canyon.
   Alternates kept in public/images/options/:
   hero-option-1-cast-lineup.webp
   hero-option-3-two-worlds.webp
   All public imagery is freshly generated; original reference pack
   files are never used publicly. */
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
  { real: 'Kai Mercer, 19', avatar: 'ROOK', role: 'Terrace scavenger. Fixes other people’s rigs for soup.', hook: 'Trusts the game more than people.', detail: 'One patched teal jacket, one amber visor lens, one grav-bike held together by tape. The first Shardrunner to understand the founder’s contest is not about speed.', img: '/images/cast/rook.jpg', group: 'heroes', accent: '#ffb347' },
  { real: 'Nova Reyes, 20', avatar: 'VALE', role: 'Archivist who memorised the founder’s journals.', hook: 'Keeps secrets “for your own good.”', detail: 'Rival first, ally second. Her floating index cards carry everything Elias Vane ever wrote, including the parts Helix would pay to erase.', img: '/images/cast/vale.jpg', group: 'heroes', accent: '#c77dff' },
  { real: 'Juno Park, 21', avatar: 'JUNKYARD', role: 'Mechanic. Builds vehicles out of scrap and spite.', hook: 'Jokes when scared.', detail: 'Orange exosuit, two mechanical tool arms, zero patience for corporate engineering. If it moves, Juno can make it move faster.', img: '/images/cast/junkyard.jpg', group: 'heroes', accent: '#ff8c42' },
  { real: 'Zara Okonkwo, 23', avatar: 'KESTREL', role: 'Former Helix security, now rogue.', hook: 'Acts before talking.', detail: 'Falcon hood, twin energy blades, and a past inside Helix Tower she does not discuss. She knows how the Uniforms think because she trained beside them.', img: '/images/cast/kestrel.jpg', group: 'heroes', accent: '#ff4d6d' },
  { real: 'Milo Varga, 17', avatar: 'PIP', role: 'Drone pilot and comic heart, with Biscuit.', hook: 'Livestreams things he should not.', detail: 'Mint hoodie, round drone, no fear and less timing. Pip’s stream catches everything, including the moment that costs Kai the first shard.', img: '/images/cast/pip.jpg', group: 'heroes', accent: '#7bf1c8' },
  { real: 'Mara Voss, 40s', avatar: 'CEO, HELIX DYNAMICS', role: 'Wants PARALLAX paywalled and full of advertising.', hook: 'Never raises her voice.', detail: 'White suit, gold helix pin, total calm. Mara does not need to win the contest if she can buy, bury or outlaw everyone playing it.', img: '/images/cast/mara-voss.jpg', group: 'helix', accent: '#f5d67b' },
  { real: 'Identity unknown', avatar: 'SABLE', role: 'Mercenary avatar. Sells Shardrunner locations to Helix.', hook: 'One red eye line. No face. No loyalty.', detail: 'A black mask, a coiled energy whip, and a price for every secret in PARALLAX. Nobody knows who logs in behind SABLE.', img: '/images/cast/sable.jpg', group: 'helix', accent: '#ff3355' },
  { real: 'Elias Vane', avatar: 'THE CARTOGRAPHER', role: 'The vanished founder, seen in recordings and memory replays.', hook: 'Hid the shards where he was afraid to look.', detail: 'Seven years gone and still running the world he built. Every shard is one of his regrets, turned into a test.', img: '/images/cast/cartographer.jpg', group: 'helix', accent: '#ffb347' },
  { real: 'Archive AI', avatar: 'THE INDEX', role: 'Guardian of the founder’s journals.', hook: 'A curious child made of light and paper.', detail: 'Golden, barefoot, dissolving into pages. The Index remembers everything Vane wrote and asks the questions nobody wants answered.', img: '/images/cast/the-index.jpg', group: 'helix', accent: '#ffe9a8' },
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
  { name: 'Shard of Return', colour: 'Teal', hex: '#2ee6c8', test: 'A race everyone loses by going forward. The finish is behind the start.', img: '/images/props/shard-return.jpg', alt: 'Teal curved boomerang shard with circuit engravings', ep: 'Episode 2' },
  { name: 'Shard of the Unsent Message', colour: 'Amber', hex: '#ffb347', test: 'Deliver a message the founder never sent, without opening it.', img: '/images/props/shard-unsent.jpg', alt: 'Amber sealed-envelope shard with glowing wax seal', ep: 'Episode 5' },
  { name: 'Shard of the Broken Duet', colour: 'Magenta', hex: '#ff4fd8', test: 'Finish a two-player performance with a stranger. Solo players fail.', img: '/images/props/shard-duet.jpg', alt: 'Magenta shard split into two mirrored halves', ep: 'Episode 7' },
  { name: 'Shard of the First Build', colour: 'Violet', hex: '#9d6bff', test: 'Survive the original, broken PARALLAX exactly as it first shipped.', img: '/images/props/shard-first-build.jpg', alt: 'Violet shard pixel-glitching into cubes', ep: 'Episode 9' },
  { name: 'Shard of Letting Go', colour: 'White-gold', hex: '#ffe9a8', test: 'Win by giving away your best item, and meaning it.', img: '/images/props/shard-letting-go.jpg', alt: 'White-gold open-hand shard', ep: 'Episode 11' },
];

type Episode = { n: number; title: string; log: string; img?: string; status?: string; shardHex?: string };
const EPISODES: Episode[] = [
  { n: 1, title: 'The Broadcast', log: 'A dead founder speaks on every screen, and Kai enters the first race on a bike held together by tape.', img: '/images/episodes/kf13-catch.jpg', status: 'In production' },
  { n: 2, title: 'Backwards', log: 'Kai races the Grav-Canyon in reverse for the Shard of Return, and SABLE sells his name to Helix.', shardHex: '#2ee6c8' },
  { n: 3, title: 'The Offer', log: 'Mara Voss offers money and a real apartment. Kai refuses, and his Terrace block loses power.' },
  { n: 4, title: 'Vale', log: 'A Neon Bazaar ambush turns a rivalry into an alliance neither of them trusts yet.' },
  { n: 5, title: 'The Unsent Message', log: 'In the Memory Theatre, a sealed message tests everyone who carries it.', shardHex: '#ffb347' },
  { n: 6, title: 'Uniforms', log: 'Helix floods the Bazaar, Juno’s vehicle debuts, and a livestream gives away the hideout.' },
  { n: 7, title: 'The Broken Duet', log: 'Kai and Nova must finish a performance together, then meet offline for the first time.', shardHex: '#ff4fd8' },
  { n: 8, title: 'Loyalty', log: 'Zara is taken in the real world. The rescue has to happen in both.' },
  { n: 9, title: 'The First Build', log: 'The Sunken Arcade holds the fourth shard, and evidence the founder may not be dead.', shardHex: '#9d6bff' },
  { n: 10, title: 'Sable', log: 'A betrayal in the dark, and a shard changes hands.' },
  { n: 11, title: 'Letting Go', log: 'The final shard is won by giving something away. The Vault opens.', shardHex: '#ffe9a8' },
  { n: 12, title: 'The Prime Key', log: 'Inside the Vault, Kai faces Voss’s contract and decides what PARALLAX becomes.' },
];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M8 5v14l11-7z" /></svg>
);
const ArrowIcon = ({ flip = false }: { flip?: boolean }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
    <path fill="currentColor" d="M13.2 4.2 19.8 12l-6.6 7.8-1.7-1.5L16.2 12l-4.7-6.3zM4 11h11v2H4z" />
  </svg>
);

function SectionHead({ num, kicker, title, ghost }: { num: string; kicker: string; title: string; ghost: string }) {
  return (
    <div className="section-head">
      <span className="ghost" aria-hidden="true">{ghost}</span>
      <p className="kicker"><span className="kicker-num">{num}</span> {kicker}</p>
      <h2>{title}</h2>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState<'heroes' | 'helix'>('heroes');
  const [selected, setSelected] = useState<CastMember | null>(null);
  const [menu, setMenu] = useState(false);
  const [shard, setShard] = useState(0);
  const [railProgress, setRailProgress] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useReveal();

  /* Cast modal: Esc to close, lock scroll, focus the close button. */
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setSelected(null); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [selected]);

  const onHeroMove = (e: React.MouseEvent) => {
    const el = heroRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', String((e.clientX - r.left) / r.width - 0.5));
    el.style.setProperty('--my', String((e.clientY - r.top) / r.height - 0.5));
  };

  const onRailScroll = () => {
    const el = railRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setRailProgress(max > 0 ? el.scrollLeft / max : 0);
  };
  const scrollRail = (dir: 1 | -1) => {
    const el = railRef.current;
    if (el) el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.85, 380), behavior: 'smooth' });
  };

  const activeShard = SHARDS[shard];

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

      <section className="hero" id="top" ref={heroRef} onMouseMove={onHeroMove}>
        <div className="hero-bg" style={{ backgroundImage: `url(${HERO_IMAGE})` }} aria-hidden="true" />
        <div className="hero-mesh" aria-hidden="true" />
        <svg className="hero-lines" viewBox="0 0 1200 700" preserveAspectRatio="none" aria-hidden="true">
          <path d="M-40 560 C 260 420, 420 640, 700 470 S 1120 300, 1260 360" />
          <path d="M-40 640 C 300 520, 520 700, 820 540 S 1140 420, 1260 470" />
          <path d="M120 720 C 300 480, 620 560, 900 330 S 1180 180, 1260 210" />
        </svg>
        <div className="hero-orbs" aria-hidden="true">
          {SHARDS.map((s, i) => (
            <img key={s.name} className="orb" src={s.img} alt="" loading="lazy" style={{ ['--orb' as string]: s.hex, ['--i' as string]: i }} />
          ))}
        </div>
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-inner">
          <p className="kicker hero-anim" style={{ ['--d' as string]: '0s' }}>An original animated series</p>
          <h1 aria-label="THE LAST LOGIN">
            <span className="hero-line" style={{ ['--d' as string]: '0.08s' }}>THE LAST</span>
            <span className="hero-line grad" style={{ ['--d' as string]: '0.2s' }}>LOGIN</span>
          </h1>
          <p className="tagline hero-anim" style={{ ['--d' as string]: '0.34s' }}>In 2051, everyone lives twice.</p>
          <p className="hero-sub hero-anim" style={{ ['--d' as string]: '0.44s' }}>
            Five Signal Shards are hidden inside PARALLAX. Assemble them, open the Vault,
            and the Prime Key gives you total control of the world everyone lives in.
            A broke scavenger named Kai just became the Shardrunner nobody expected.
          </p>
          <div className="cta-row hero-anim" style={{ ['--d' as string]: '0.56s' }}>
            <a className="btn" href={YOUTUBE_URL} target="_blank" rel="noreferrer"><PlayIcon /> Subscribe on YouTube</a>
            <a className="btn btn-ghost" href="#cast">Meet the Shardrunners</a>
          </div>
          <ul className="stats hero-anim" style={{ ['--d' as string]: '0.68s' }} aria-label="Series facts">
            <li><strong>12</strong><span>Episodes</span></li>
            <li><strong>5</strong><span>Signal Shards</span></li>
            <li><strong>1</strong><span>Prime Key</span></li>
            <li><strong>Weekly</strong><span>New episode</span></li>
          </ul>
        </div>
        <a className="scroll-cue" href="#story" aria-label="Scroll to the story">
          <span className="scroll-cue-line" aria-hidden="true" />
          <span>Scroll</span>
        </a>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((n) => (
            <span key={n}>FIVE SHARDS <i>◆</i> ONE KEY <i>◆</i> TOTAL CONTROL <i>◆</i> NEW EPISODE EVERY WEEK <i>◆</i> </span>
          ))}
        </div>
      </div>

      <main>
        <section id="story" className="section reveal">
          <SectionHead num="01" kicker="The story" title="Two lives. One contest." ghost="PARALLAX" />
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
            <article className="world-card real">
              <img src="/images/world/terraces.jpg" alt="The Terraces, stacked container homes above flood water in Neo-Warsaw" loading="lazy" />
              <div>
                <p className="world-tag">The real world</p>
                <h3>The Terraces</h3>
                <p>Real life, 2051. Heat, flooding and rationed power. Stacked container homes above black water, cable lifts, rain that never quite stops. Kai fixes rigs here for soup.</p>
              </div>
            </article>
            <article className="world-card virtual">
              <img src="/images/world/neon-bazaar.jpg" alt="The Neon Bazaar inside PARALLAX, teal and magenta marketplace" loading="lazy" />
              <div>
                <p className="world-tag">The second life</p>
                <h3>PARALLAX</h3>
                <p>The second life. Work, learning, racing, everything, in saturated teal, magenta and amber. It is also the board the founder’s contest is played on.</p>
              </div>
            </article>
          </div>
          <figure className="wide-figure">
            <img src="/images/episodes/kf03-broadcast.jpg" alt="Kai watches the Cartographer broadcast on every screen in his container home" loading="lazy" />
            <figcaption>Episode 1, “The Broadcast”: every screen in both worlds says the same thing at once.</figcaption>
          </figure>
        </section>

        <section id="cast" className="section reveal">
          <SectionHead num="02" kicker="The cast" title="Shardrunners and the people hunting them" ghost="CAST" />
          <div className="tabs" role="tablist" aria-label="Cast filter">
            <button role="tab" aria-selected={tab === 'heroes'} className={tab === 'heroes' ? 'tab active' : 'tab'} onClick={() => setTab('heroes')}>The Shardrunners</button>
            <button role="tab" aria-selected={tab === 'helix'} className={tab === 'helix' ? 'tab active' : 'tab'} onClick={() => setTab('helix')}>Helix &amp; Others</button>
          </div>
          <div className="cast-grid" key={tab}>
            {CAST.filter((c) => c.group === tab).map((c, i) => (
              <article
                key={c.avatar}
                className="cast-card"
                style={{ ['--accent' as string]: c.accent, ['--d' as string]: `${i * 0.07}s` }}
              >
                <button
                  className="cast-open"
                  onClick={() => setSelected(c)}
                  aria-haspopup="dialog"
                  aria-label={`Open ${c.avatar} profile`}
                >
                  <span className="cast-media">
                    <img src={c.img} alt={`${c.avatar} character design`} loading="lazy" />
                    <span className="cast-shine" aria-hidden="true" />
                  </span>
                  <span className="cast-body">
                    <span className="avatar-name">{c.avatar}</span>
                    <span className="real-name">{c.real}</span>
                    <span className="cast-role">{c.role}</span>
                    <span className="cast-hook">{c.hook}</span>
                    <span className="cast-more">Open profile <ArrowIcon /></span>
                  </span>
                </button>
              </article>
            ))}
          </div>
        </section>

        <section id="world" className="section reveal">
          <SectionHead num="03" kicker="The world" title="Zones of PARALLAX" ghost="WORLD" />
          <div className="rail-controls">
            <div className="rail-progress" aria-hidden="true">
              <span style={{ transform: `scaleX(${0.08 + railProgress * 0.92})` }} />
            </div>
            <div className="rail-btns">
              <button onClick={() => scrollRail(-1)} aria-label="Scroll zones back"><ArrowIcon flip /></button>
              <button onClick={() => scrollRail(1)} aria-label="Scroll zones forward"><ArrowIcon /></button>
            </div>
          </div>
          <div className="zone-scroll" ref={railRef} onScroll={onRailScroll} tabIndex={0} aria-label="Zones of PARALLAX, horizontally scrollable">
            {ZONES.map((z, i) => (
              <article className="zone-card" key={z.name}>
                <img src={z.img} alt={z.name} loading="lazy" />
                <div className="zone-copy">
                  <span className="zone-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{z.name}</h3>
                  <p>{z.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="shards" className="section reveal">
          <SectionHead num="04" kicker="The quest" title="Five Signal Shards" ghost="SHARDS" />
          <p className="lede">Each shard tests one of the founder’s regrets, not just your skill. Assemble all five and the Vault of Signals opens. Select a shard to inspect its test.</p>
          <div className="shard-selector" role="tablist" aria-label="Choose a Signal Shard">
            {SHARDS.map((s, i) => (
              <button
                key={s.name}
                role="tab"
                aria-selected={shard === i}
                className={shard === i ? 'shard-pick active' : 'shard-pick'}
                style={{ ['--shard' as string]: s.hex }}
                onClick={() => setShard(i)}
              >
                <img className="shard-thumb" src={s.img} alt="" loading="lazy" />
                <span>{s.colour}</span>
              </button>
            ))}
          </div>
          <div className="shard-layout">
            <article
              className="shard-detail"
              key={activeShard.name}
              style={{ ['--shard' as string]: activeShard.hex }}
              role="tabpanel"
              aria-label={activeShard.name}
            >
              <div className="shard-visual">
                <span className="shard-ring" aria-hidden="true" />
                <img className="shard-img" src={activeShard.img} alt={activeShard.alt} loading="lazy" />
              </div>
              <div>
                <p className="shard-meta">{activeShard.colour} shard · {activeShard.ep}</p>
                <h3>{shard + 1}. {activeShard.name}</h3>
                <p className="shard-test">{activeShard.test}</p>
                <div className="shard-dots" aria-hidden="true">
                  {SHARDS.map((s, i) => (
                    <span key={s.name} className={i === shard ? 'on' : ''} style={{ ['--shard' as string]: s.hex }} />
                  ))}
                </div>
              </div>
            </article>
            <div className="shard-art">
              <img src="/images/props/signal-shards.jpg" alt="The five Signal Shards" loading="lazy" />
              <img src="/images/props/prime-key.jpg" alt="The Prime Key" loading="lazy" />
              <p>The five shards, and the Prime Key they unlock: total admin control of PARALLAX.</p>
            </div>
          </div>
        </section>

        <section className="section reveal" aria-label="Scoreboard">
          <SectionHead num="05" kicker="The scoreboard" title="No Shardrunner has scored. Yet." ghost="SCORE" />
          <div className="scoreboard" role="img" aria-label="Blank scoreboard with five empty rows and five coloured shard icons">
            <div className="sb-scan" aria-hidden="true" />
            <div className="sb-head">
              <span>SHARDRUNNER</span>
              <span className="sb-shards">
                {SHARDS.map((s) => <span key={s.name} className="sb-dot" style={{ background: s.hex, boxShadow: `0 0 12px ${s.hex}` }} />)}
              </span>
            </div>
            {[1, 2, 3, 4, 5].map((r) => (
              <div className="sb-row" key={r} style={{ ['--d' as string]: `${r * 0.18}s` }}>
                <span className="sb-rank">{r}</span>
                <span className="sb-name" />
                <span className="sb-dots">{SHARDS.map((s) => <span key={s.name} className="sb-dot empty" />)}</span>
              </div>
            ))}
          </div>
          <p className="lede center">Seven years empty. Episode 1 is where that starts to change.</p>
        </section>

        <section id="episodes" className="section reveal">
          <SectionHead num="06" kicker="Season 1" title="Episodes" ghost="SEASON 1" />
          <ol className="timeline">
            {EPISODES.map((e) => (
              <li
                key={e.n}
                className={`${e.shardHex ? 'ep shard-ep' : 'ep'}${e.n === 1 ? ' featured' : ''}`}
                style={e.shardHex ? { ['--shard' as string]: e.shardHex } : undefined}
              >
                <span className="ep-marker" aria-hidden="true">{e.shardHex ? '◆' : e.n}</span>
                <div className="ep-body">
                  <div className="ep-top">
                    <h3>Episode {e.n}: {e.title}</h3>
                    <span className={e.n === 1 ? 'pill pill-live' : 'pill'}>
                      {e.status ?? 'Coming weekly'}{e.shardHex ? ' · Shard episode' : ''}
                    </span>
                  </div>
                  <p>{e.log}</p>
                  {e.img && <img className="ep-img" src={e.img} alt="ROOK catches Pip mid-air in Episode 1" loading="lazy" />}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section watch reveal">
          <div className="watch-grid">
            <div className="watch-media">
              <img src="/images/episodes/ep01-thumbnail-a.jpg" alt="Episode 1 thumbnail: ROOK catches Pip, text reads Save him or win" loading="lazy" />
              <span className="watch-badge">Episode 1</span>
            </div>
            <div>
              <p className="kicker"><span className="kicker-num">07</span> Watch</p>
              <h2>He lost the race on purpose</h2>
              <p className="lede">Episode 1, “The Broadcast”, is in production now. New episode every week on YouTube.</p>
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

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label={`${selected.avatar} profile`}
            style={{ ['--accent' as string]: selected.accent }}
            onClick={(e) => e.stopPropagation()}
          >
            <button ref={closeRef} className="modal-close" onClick={() => setSelected(null)} aria-label="Close profile">
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M18.3 5.7 12 12l6.3 6.3-1.4 1.4L10.6 13.4 4.3 19.7 2.9 18.3 9.2 12 2.9 5.7 4.3 4.3l6.3 6.3 6.3-6.3z" transform="translate(1.4 0) scale(0.92)" /></svg>
            </button>
            <img src={selected.img} alt={`${selected.avatar} character design`} />
            <div className="modal-copy">
              <p className="kicker">{selected.group === 'heroes' ? 'The Shardrunners' : 'Helix & Others'}</p>
              <h3>{selected.avatar}</h3>
              <p className="real-name">{selected.real}</p>
              <p className="cast-role">{selected.role}</p>
              <p className="cast-hook">{selected.hook}</p>
              <p className="modal-detail">{selected.detail}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

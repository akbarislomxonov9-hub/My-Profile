import React, { useCallback, useEffect, useRef, useState } from 'react';

const HX = (u: string) =>
  'https://images.higgs.ai/?default=1&output=webp&url=' + encodeURIComponent(u) + '&w=2048&q=85';
const CF = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/';
const R2 = 'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/';

const PLATE_URL = HX(CF + 'hf_20261111_001031_a09dc558-2c69-4e05-83a4-5f01ebdd1363.png');
const CASEPLATE_URL = HX(CF + 'hf_20261111_001031_4a7c3fd9-2168-4219-9736-096a17bbb0e2.png');
const CUT_URL = HX(CF + 'hf_20261111_001143_ec356b1a-50a2-4b50-82fc-e346c914a406.png');
const BADGE_URL =
  'https://images.higgs.ai/?default=1&output=webp&url=' +
  encodeURIComponent(CF + 'hf_20261111_001143_65c037e6-0768-4b12-9f17-17be132ce16b.png') +
  '&w=1200&q=85';
const TRANS_URL = CF + 'hf_20261111_001144_2b054228-95af-41d5-922d-b02979fe485b.mp4';
const USER_PHOTO_URL = '/assets/aistudio/image_38c2adcd.png';

interface CaseItem {
  video: string;
  title: string;
  rows: [string, string, string];
  key: string;
  text: string;
}

const CASES: CaseItem[] = [
  {
    video: R2 + 'vell-lookbook.mp4',
    title: 'VELL LOOKBOOK',
    rows: ['STUDIO VELL', 'E-COMMERCE', '2026'],
    key: '// vell lookbook',
    text: '— a runway lookbook where every look steps forward on scroll and the cart follows along.',
  },
  {
    video: R2 + 'vasari-vhs-hero.mp4',
    title: 'VASARI SHELF',
    rows: ['VASARI ARCHIVE', 'PORTFOLIO', '2026'],
    key: '// vasari shelf',
    text: '— a director’s archive told as a shelf of tapes: pull one out and its story plays.',
  },
  {
    video: R2 + 'living-portrait-hero.mp4',
    title: 'MINA PORTRAIT',
    rows: ['MINA 3D', 'PERSONAL SITE', '2025'],
    key: '// mina portrait',
    text: '— a 3D creator’s homepage where the portrait follows your cursor and pulls faces.',
  },
];

const EASE_DEFAULT = 'cubic-bezier(0.2, 0.8, 0.2, 1)';
const EASE_OUT_FAST = 'cubic-bezier(0.5, 0, 0.75, 0)';
const EASE_GLIDE = 'cubic-bezier(0.65, 0, 0.35, 1)';

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const nextFrame = () => new Promise<void>((r) => requestAnimationFrame(() => r()));

function DeveloperCard({
  isHovered,
  onHitEnter,
  onHitLeave,
  withHit = true,
}: {
  isHovered?: boolean;
  onHitEnter?: () => void;
  onHitLeave?: () => void;
  withHit?: boolean;
}) {
  return (
    <>
      <img
        className="lanyard"
        src={BADGE_URL}
        alt="White lanyard and clear ID sleeve"
        referrerPolicy="no-referrer"
      />
      <div className="card">
        <h4>
          DEVELOPER
          <br />
          CARD
        </h4>
        <div className="yr">2026</div>
        <div className="role">FULL-STACK // DEVELOPER</div>
        <div className="ph">
          <img
            src={USER_PHOTO_URL}
            alt="Developer portrait with peace hand gesture"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="row">
          <span>NAME</span>
          <b>Akow</b>
        </div>
        <div className="row">
          <span>FOCUS</span>
          <b>SOFTWARE &amp; MOTION</b>
        </div>
        <div className="row">
          <span>TG</span>
          <b>@Islomxonow</b>
        </div>
        <div className="row">
          <span>EMAIL</span>
          <b>akbarislomxonov9@gmail.com</b>
        </div>
      </div>
      {withHit && (
        <div
          className="hit"
          aria-hidden="true"
          onPointerEnter={onHitEnter}
          onPointerLeave={onHitLeave}
          onClick={onHitEnter}
        />
      )}
    </>
  );
}

export default function App() {
  const [caseIdx, setCaseIdx] = useState(0);
  const [activeCase, setActiveCase] = useState<CaseItem>(CASES[0]);
  const [modalMode, setModalMode] = useState<'contacts' | 'discuss' | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [inquirySent, setInquirySent] = useState(false);
  const [badgeHovered, setBadgeHovered] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const plateRef = useRef<HTMLImageElement>(null);
  const cutRef = useRef<HTMLImageElement>(null);
  const caseplateRef = useRef<HTMLImageElement>(null);
  const transRef = useRef<HTMLVideoElement>(null);
  const wmRef = useRef<SVGSVGElement>(null);
  const scriptRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const caseVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const tagRefs = useRef<(HTMLElement | null)[]>([]);
  const hintRef = useRef<HTMLDivElement>(null);
  const ticketRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLDivElement>(null);

  // Mobile refs
  const mWmRef = useRef<HTMLDivElement>(null);
  const mScriptRef = useRef<HTMLDivElement>(null);
  const mBadgeWrapRef = useRef<HTMLDivElement>(null);
  const mBadgeInnerRef = useRef<HTMLDivElement>(null);

  // Runtime state refs
  const modeRef = useRef<'hero' | 'case'>('hero');
  const caseIdxRef = useRef(0);
  const busyRef = useRef(false);
  const enteredRef = useRef(false);
  const transReadyRef = useRef(false);
  const transBlobUrlRef = useRef<string | null>(null);
  const swayAnimsRef = useRef<Animation[]>([]);
  const wheelLockUntilRef = useRef(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const rmRef = useRef(false);
  const modalOpenRef = useRef(false);

  useEffect(() => {
    modalOpenRef.current = modalMode !== null;
  }, [modalMode]);

  const isRM = () => rmRef.current;

  const setBusy = useCallback((val: boolean) => {
    busyRef.current = val;
    document.body.classList.toggle('busy', val);
  }, []);

  const pose = useCallback((m: 'hero' | 'case') => {
    const W = window.innerWidth;
    const H = window.innerHeight;
    const mob = W <= 820;

    if (!mob) {
      const cover = Math.max(W / 1440, H / 810);
      const u = Math.min(W / 1440, H / 900);
      if (m === 'hero') {
        const s = cover;
        return { s, x: (W - 1440 * s) / 2, y: 0, mob };
      }
      const top = 66 * u;
      const fit = (H - top - 28 * u) / (762 - 79);
      let s: number;
      let y: number;
      if (fit >= cover) {
        s = cover;
        y = Math.min(0, Math.max(H - 810 * s, top - 79 * s));
      } else {
        s = fit;
        y = top - 79 * fit;
      }
      return { s, x: (W - 1440 * s) / 2, y, mob };
    }

    if (m === 'hero') {
      const s = Math.min(W / 650, (0.62 * H) / 810);
      return { s, x: W / 2 - 805 * s, y: H - 790 * s, mob };
    }

    const navH = 0.022 * H + 42 + 22;
    const ticketH = ticketRef.current?.offsetHeight || 156;
    const descH = descRef.current?.offsetHeight || 60;
    const uiBottom = 62 + ticketH + 18 + Math.max(60, descH) + 14;
    const s = Math.min((W - 28) / 905, Math.max(0.2, (H - navH - uiBottom) / (762 - 95)));
    return { s, x: W / 2 - 720 * s, y: H - navH - 762 * s, mob };
  }, []);

  const fitHero = useCallback((p: { s: number; x: number; y: number; mob: boolean }) => {
    if (p.mob) return;
    const W = window.innerWidth;
    const H = window.innerHeight;
    const vl = Math.max(0, -p.x / p.s);
    const vr = Math.min(1440, (W - p.x) / p.s);
    const pad = 18 / p.s;

    if (wmRef.current) {
      wmRef.current.style.left = `${vl + 0.6 * pad}px`;
      wmRef.current.style.width = `${vr - vl - 1.2 * pad}px`;
    }
    if (badgeRef.current) {
      badgeRef.current.style.left = `${Math.min(986, vr - pad - 417)}px`;
      const vb = Math.min(810, (H - p.y) / p.s);
      badgeRef.current.style.top = `${Math.min(-165, vb - 56 / p.s - 935)}px`;
    }
    if (scriptRef.current) {
      scriptRef.current.style.left = `${vl + pad + 70}px`;
    }
  }, []);

  const place = useCallback(
    (m: 'hero' | 'case') => {
      const frame = frameRef.current;
      const stage = stageRef.current;
      if (!frame || !stage) return;

      const p = pose(m);
      frame.style.transform = `translate(${p.x}px, ${p.y}px) scale(${p.s})`;
      frame.classList.toggle('d-fade', !p.mob);
      frame.classList.toggle('m-fade', p.mob);
      frame.classList.toggle('m-case', m === 'case');
      stage.classList.toggle('m-case', m === 'case');

      if (!p.mob && m === 'hero') {
        fitHero(p);
      }
      if (p.mob) {
        if (mBadgeWrapRef.current) {
          const w = mBadgeWrapRef.current.offsetWidth || window.innerWidth * 0.27;
          document.documentElement.style.setProperty('--mbs', String(w / 582));
        }
        if (ticketRef.current) {
          const th = ticketRef.current.offsetHeight || 156;
          document.documentElement.style.setProperty('--th', `${th}px`);
        }
      }
    },
    [fitHero, pose]
  );

  const stopSway = useCallback(() => {
    swayAnimsRef.current.forEach((a) => a.cancel());
    swayAnimsRef.current = [];
  }, []);

  const startSway = useCallback(() => {
    stopSway();
    if (isRM()) return;
    const targets = [badgeRef.current, mBadgeInnerRef.current].filter(Boolean) as HTMLElement[];
    swayAnimsRef.current = targets.map((el) =>
      el.animate(
        [{ transform: 'rotate(-1.1deg)' }, { transform: 'rotate(1.1deg)' }],
        {
          duration: 3200,
          iterations: Infinity,
          direction: 'alternate',
          easing: 'ease-in-out',
        }
      )
    );
  }, [stopSway]);

  const handleBadgeEnter = useCallback(() => {
    if (modeRef.current !== 'hero' || busyRef.current || isRM()) return;
    setBadgeHovered(true);
    badgeRef.current?.animate(
      [
        { transform: 'rotate(0deg)' },
        { transform: 'rotate(-6deg)' },
        { transform: 'rotate(4deg)' },
        { transform: 'rotate(-2deg)' },
        { transform: 'rotate(0deg)' },
      ],
      {
        duration: 1400,
        easing: 'ease-out',
        composite: 'add',
      }
    );
  }, []);

  const handleBadgeLeave = useCallback(() => {
    setBadgeHovered(false);
  }, []);

  const playOnly = useCallback((idx: number) => {
    caseVideoRefs.current.forEach((vid, i) => {
      if (!vid) return;
      if (i === idx) {
        try {
          vid.currentTime = 0;
        } catch {
          // ignore seek error before metadata
        }
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, []);

  const preloadCaseVideo = useCallback((idx: number) => {
    const vid = caseVideoRefs.current[idx];
    if (vid && vid.preload === 'none') {
      vid.preload = 'auto';
      vid.load();
    }
  }, []);

  const fillCase = useCallback((i: number) => {
    caseIdxRef.current = i;
    setCaseIdx(i);
    setActiveCase(CASES[i]);
  }, []);

  const caseIn = useCallback((i: number, first: boolean) => {
    fillCase(i);
    const durScale = isRM() ? 0 : 1;
    const ticket = ticketRef.current;
    const desc = descRef.current;

    // Wait one rAF after state update so mobile --th measures updated ticket
    requestAnimationFrame(() => {
      if (window.innerWidth <= 820 && ticket) {
        document.documentElement.style.setProperty('--th', `${ticket.offsetHeight || 156}px`);
      }

      if (ticket) {
        ticket.getAnimations().forEach((a) => a.cancel());
        ticket.animate(
          [
            { opacity: 0, transform: 'translateY(-60px) rotate(-6deg)' },
            { opacity: 1, transform: 'translateY(6px) rotate(1.2deg)', offset: 0.7 },
            { opacity: 1, transform: 'none' },
          ],
          {
            duration: 800 * durScale,
            delay: (first ? 150 : 0) * durScale,
            easing: EASE_DEFAULT,
            fill: 'both',
          }
        );
      }

      if (desc) {
        const children = Array.from(desc.children) as HTMLElement[];
        children.forEach((el, k) => {
          el.getAnimations().forEach((a) => a.cancel());
          el.animate(
            [
              { opacity: 0, transform: 'translateY(14px)' },
              { opacity: 1, transform: 'none' },
            ],
            {
              duration: 600 * durScale,
              delay: ((first ? 250 : 80) + k * 70) * durScale,
              easing: EASE_DEFAULT,
              fill: 'both',
            }
          );
        });
      }
    });
  }, [fillCase]);

  const caseOut = useCallback(async () => {
    const durScale = isRM() ? 0 : 1;
    const ticket = ticketRef.current;
    const desc = descRef.current;

    if (ticket) {
      ticket.getAnimations().forEach((a) => a.cancel());
      ticket.animate(
        [
          { opacity: 1, transform: 'none' },
          { opacity: 0, transform: 'translateY(-40px) rotate(4deg)' },
        ],
        {
          duration: 380 * durScale,
          easing: EASE_OUT_FAST,
          fill: 'forwards',
        }
      );
    }

    if (desc) {
      const children = Array.from(desc.children) as HTMLElement[];
      children.forEach((el, k) => {
        el.getAnimations().forEach((a) => a.cancel());
        el.animate(
          [
            { opacity: 1, transform: 'none' },
            { opacity: 0, transform: 'translateY(-10px)' },
          ],
          {
            duration: 300 * durScale,
            delay: k * 40 * durScale,
            easing: EASE_OUT_FAST,
            fill: 'forwards',
          }
        );
      });
    }

    await sleep(360 * durScale);
  }, []);

  const flashScreen = useCallback((peak: number, duration: number) => {
    const flash = flashRef.current;
    if (!flash || isRM()) return;
    flash.getAnimations().forEach((a) => a.cancel());
    flash.animate(
      [
        { opacity: 0 },
        { opacity: peak, offset: 0.2 },
        { opacity: 0 },
      ],
      {
        duration,
        easing: 'ease-out',
        fill: 'forwards',
      }
    );
  }, []);

  const arriveCase = useCallback(async () => {
    const durScale = isRM() ? 0 : 1;
    modeRef.current = 'case';
    document.body.classList.add('is-case');

    if (plateRef.current) plateRef.current.style.visibility = 'hidden';
    if (cutRef.current) {
      cutRef.current.getAnimations().forEach((a) => a.cancel());
      cutRef.current.style.opacity = '0';
    }
    if (screenRef.current) {
      screenRef.current.getAnimations().forEach((a) => a.cancel());
      screenRef.current.style.opacity = '1';
    }

    flashScreen(0.55, 600);

    const v0 = caseVideoRefs.current[0];
    if (v0) {
      v0.getAnimations().forEach((a) => a.cancel());
      v0.animate(
        [
          { opacity: 0, transform: 'scale(1.06)' },
          { opacity: 1, transform: 'scale(1)' },
        ],
        {
          duration: 700 * durScale,
          easing: EASE_DEFAULT,
          fill: 'forwards',
        }
      );
    }

    playOnly(0);
    caseIn(0, true);
    preloadCaseVideo(1);

    await sleep(700 * durScale);
    setBusy(false);
    frameRef.current?.classList.remove('glide');
    // Re-sync layout for mobile ticket height
    place('case');
  }, [caseIn, flashScreen, place, playOnly, preloadCaseVideo, setBusy]);

  const heroOut = useCallback(async () => {
    const durScale = isRM() ? 0 : 1;
    stopSway();

    const wmTargets = [wmRef.current, mWmRef.current].filter(Boolean) as Element[];
    wmTargets.forEach((el) => {
      el.getAnimations().forEach((a) => a.cancel());
      el.animate(
        [
          { opacity: 1, transform: 'translateY(0)' },
          { opacity: 0, transform: 'translateY(-40px)' },
        ],
        {
          duration: 380 * durScale,
          easing: EASE_OUT_FAST,
          fill: 'forwards',
        }
      );
    });

    const scriptTargets = [scriptRef.current, mScriptRef.current].filter(Boolean) as Element[];
    scriptTargets.forEach((el) => {
      el.getAnimations().forEach((a) => a.cancel());
      el.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 380 * durScale,
        easing: EASE_OUT_FAST,
        fill: 'forwards',
      });
    });

    const badgeTargets = [badgeRef.current, mBadgeInnerRef.current].filter(Boolean) as Element[];
    badgeTargets.forEach((el) => {
      el.getAnimations().forEach((a) => a.cancel());
      el.animate(
        [
          { opacity: 1, transform: 'translateY(0) rotate(0deg)' },
          { opacity: 0, transform: 'translateY(-110%) rotate(-6deg)' },
        ],
        {
          duration: 380 * durScale,
          easing: EASE_OUT_FAST,
          fill: 'forwards',
        }
      );
    });

    await sleep(330 * durScale);
  }, [stopSway]);

  const heroIn = useCallback(() => {
    const durScale = isRM() ? 0 : 1;

    const wmTargets = [wmRef.current, mWmRef.current].filter(Boolean) as Element[];
    wmTargets.forEach((el) => {
      el.getAnimations().forEach((a) => a.cancel());
      el.animate(
        [
          { opacity: 0, transform: 'translateY(40px)' },
          { opacity: 1, transform: 'none' },
        ],
        {
          duration: 700 * durScale,
          easing: EASE_DEFAULT,
          fill: 'forwards',
        }
      );
    });

    const scriptTargets = [scriptRef.current, mScriptRef.current].filter(Boolean) as Element[];
    scriptTargets.forEach((el) => {
      el.getAnimations().forEach((a) => a.cancel());
      el.animate(
        [
          { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
          { opacity: 1, clipPath: 'inset(0 0% 0 0)' },
        ],
        {
          duration: 700 * durScale,
          delay: 250 * durScale,
          easing: 'cubic-bezier(0.5, 0, 0.3, 1)',
          fill: 'both',
        }
      );
    });

    const badgeTargets = [badgeRef.current, mBadgeInnerRef.current].filter(Boolean) as Element[];
    badgeTargets.forEach((el, idx) => {
      el.getAnimations().forEach((a) => a.cancel());
      const anim = el.animate(
        [
          { opacity: 0, transform: 'translateY(-110%) rotate(6deg)' },
          { opacity: 1, transform: 'translateY(0) rotate(-2deg)', offset: 0.7 },
          { opacity: 1, transform: 'rotate(0deg)' },
        ],
        {
          duration: 1100 * durScale,
          easing: EASE_DEFAULT,
          fill: 'forwards',
        }
      );
      if (idx === 0) {
        anim.onfinish = () => {
          if (modeRef.current === 'hero') startSway();
        };
      }
    });
  }, [startSway]);

  const toCase = useCallback(async () => {
    if (busyRef.current || modeRef.current === 'case') return;
    setBusy(true);

    await heroOut();

    const frame = frameRef.current;
    const trans = transRef.current;
    const caseplate = caseplateRef.current;
    const plate = plateRef.current;
    const cut = cutRef.current;

    if (isRM() || !transReadyRef.current || !trans) {
      if (plate) plate.style.visibility = 'hidden';
      if (cut) cut.style.opacity = '0';
      place('case');
      if (caseplate) {
        caseplate.getAnimations().forEach((a) => a.cancel());
        if (isRM()) {
          caseplate.style.opacity = '1';
        } else {
          await caseplate.animate([{ opacity: 0 }, { opacity: 1 }], {
            duration: 500,
            easing: EASE_DEFAULT,
            fill: 'forwards',
          }).finished;
        }
      }
      await arriveCase();
      return;
    }

    try {
      trans.currentTime = 0;
    } catch {
      // ignore
    }
    trans.style.opacity = '1';

    await nextFrame();
    await nextFrame();

    if (plate) plate.style.visibility = 'hidden';
    if (cut) {
      cut.getAnimations().forEach((a) => a.cancel());
      cut.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 260,
        easing: 'ease-out',
        fill: 'forwards',
      });
    }

    document.documentElement.style.setProperty('--glide', '1.6s');
    frame?.classList.add('glide');
    place('case');

    await new Promise<void>((resolve) => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        resolve();
      };

      const safety = setTimeout(finish, 2600);

      const step = () => {
        if (done) return;
        const dur = trans.duration || 5.04;
        const p = trans.currentTime / dur;
        if (trans.ended || p >= 0.995) {
          clearTimeout(safety);
          finish();
          return;
        }
        trans.playbackRate = Math.max(1.2, 1.8 + 2.4 * Math.sin(Math.PI * Math.min(p * 1.08, 1)));
        requestAnimationFrame(step);
      };

      trans
        .play()
        .then(() => {
          requestAnimationFrame(step);
        })
        .catch(() => {
          clearTimeout(safety);
          finish();
        });
    });

    trans.pause();
    if (caseplate) {
      caseplate.getAnimations().forEach((a) => a.cancel());
      caseplate.style.opacity = '1';
    }
    trans.style.opacity = '0';

    await arriveCase();
  }, [arriveCase, heroOut, place, setBusy]);

  const toHero = useCallback(async () => {
    if (busyRef.current || modeRef.current === 'hero') return;
    setBusy(true);

    const durScale = isRM() ? 0 : 1;
    const screen = screenRef.current;

    caseOut();
    caseVideoRefs.current.forEach((v) => v?.pause());

    if (screen) {
      screen.getAnimations().forEach((a) => a.cancel());
      screen.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 300 * durScale,
        easing: 'ease-out',
        fill: 'forwards',
      });
    }

    await sleep(220 * durScale);

    modeRef.current = 'hero';
    document.body.classList.remove('is-case');

    document.documentElement.style.setProperty('--glide', '0.9s');
    frameRef.current?.classList.add('glide');
    place('hero');

    const plate = plateRef.current;
    const cut = cutRef.current;
    const caseplate = caseplateRef.current;

    if (plate) {
      plate.style.visibility = 'visible';
      plate.getAnimations().forEach((a) => a.cancel());
      plate.animate(
        [
          { transform: 'scale(1.12)', filter: 'blur(8px)' },
          { transform: 'scale(1)', filter: 'blur(0px)' },
        ],
        {
          duration: 900 * durScale,
          easing: EASE_DEFAULT,
          fill: 'forwards',
        }
      );
    }

    if (cut) {
      cut.getAnimations().forEach((a) => a.cancel());
      cut.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 700 * durScale,
        delay: 150 * durScale,
        easing: EASE_DEFAULT,
        fill: 'forwards',
      });
    }

    if (caseplate) {
      caseplate.getAnimations().forEach((a) => a.cancel());
      caseplate.animate(
        [
          { opacity: 1, filter: 'blur(0px)' },
          { opacity: 0, filter: 'blur(12px)' },
        ],
        {
          duration: 800 * durScale,
          easing: EASE_GLIDE,
          fill: 'forwards',
        }
      );
    }

    await sleep(250 * durScale);
    heroIn();

    await sleep(750 * durScale);
    frameRef.current?.classList.remove('glide');
    setBusy(false);
  }, [caseOut, heroIn, place, setBusy]);

  const swapTo = useCallback(
    async (nextIdx: number) => {
      if (busyRef.current || modeRef.current !== 'case') return;
      const oldIdx = caseIdxRef.current;
      if (nextIdx === oldIdx) return;

      setBusy(true);
      const durScale = isRM() ? 0 : 1;
      const oldVid = caseVideoRefs.current[oldIdx];
      const newVid = caseVideoRefs.current[nextIdx];

      await Promise.all([
        caseOut(),
        oldVid
          ? oldVid
              .animate([{ opacity: 1 }, { opacity: 0 }], {
                duration: 350 * durScale,
                easing: 'ease-out',
                fill: 'forwards',
              })
              .finished.catch(() => {})
          : Promise.resolve(),
      ]);

      oldVid?.pause();
      flashScreen(0.35, 420);

      if (newVid) {
        newVid.getAnimations().forEach((a) => a.cancel());
        newVid.animate(
          [
            { opacity: 0, transform: 'scale(1.04)' },
            { opacity: 1, transform: 'scale(1)' },
          ],
          {
            duration: 500 * durScale,
            easing: EASE_DEFAULT,
            fill: 'forwards',
          }
        );
      }

      playOnly(nextIdx);
      caseIn(nextIdx, false);
      preloadCaseVideo((nextIdx + 1) % CASES.length);

      await sleep(520 * durScale);
      setBusy(false);
    },
    [caseIn, caseOut, flashScreen, playOnly, preloadCaseVideo, setBusy]
  );

  const goNextCase = useCallback(() => {
    if (modeRef.current === 'hero') {
      toCase();
      return;
    }
    const next = (caseIdxRef.current + 1) % CASES.length;
    swapTo(next);
  }, [swapTo, toCase]);

  const goPrevCase = useCallback(() => {
    if (modeRef.current !== 'case') return;
    if (caseIdxRef.current === 0) {
      toHero();
      return;
    }
    swapTo(caseIdxRef.current - 1);
  }, [swapTo, toHero]);

  // Entrance sequence + resize + video blob preload + input listeners
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    rmRef.current = mq.matches;
    const onMq = (e: MediaQueryListEvent) => {
      rmRef.current = e.matches;
    };
    mq.addEventListener('change', onMq);

    place('hero');

    const runEntrance = () => {
      if (enteredRef.current) return;
      enteredRef.current = true;

      document.querySelectorAll('.pre').forEach((el) => el.classList.remove('pre'));

      if (isRM()) {
        if (hintRef.current) hintRef.current.style.opacity = '0.85';
        return;
      }

      // 4 nav tags
      tagRefs.current.forEach((tag, i) => {
        tag?.animate(
          [
            { opacity: 0, transform: 'translateY(-40px) rotate(-4deg)' },
            { opacity: 1, transform: 'none' },
          ],
          {
            duration: 700,
            delay: 120 + i * 80,
            easing: 'cubic-bezier(0.3, 1.5, 0.5, 1)',
            fill: 'both',
          }
        );
      });

      // Wordmark (desktop + mobile)
      [wmRef.current, mWmRef.current].filter(Boolean).forEach((el) => {
        el!.animate(
          [
            { opacity: 0, transform: 'translateY(60px)', clipPath: 'inset(100% 0 0 0)' },
            { opacity: 1, transform: 'none', clipPath: 'inset(0 0 0 0)' },
          ],
          {
            duration: 1100,
            delay: 260,
            easing: EASE_DEFAULT,
            fill: 'both',
          }
        );
      });

      // Script (desktop + mobile)
      [scriptRef.current, mScriptRef.current].filter(Boolean).forEach((el) => {
        el!.animate(
          [
            { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
            { opacity: 1, clipPath: 'inset(0 0% 0 0)' },
          ],
          {
            duration: 900,
            delay: 1050,
            easing: 'cubic-bezier(0.5, 0, 0.3, 1)',
            fill: 'both',
          }
        );
      });

      // Badge drop (desktop + mobile)
      const badgeTargets = [badgeRef.current, mBadgeInnerRef.current].filter(Boolean) as Element[];
      badgeTargets.forEach((el, idx) => {
        const anim = el.animate(
          [
            { opacity: 0, transform: 'translateY(-120%) rotate(8deg)' },
            { opacity: 1, transform: 'translateY(0) rotate(-3deg)', offset: 0.6 },
            { opacity: 1, transform: 'rotate(1.6deg)', offset: 0.8 },
            { opacity: 1, transform: 'rotate(0deg)' },
          ],
          {
            duration: 1500,
            delay: 700,
            easing: EASE_DEFAULT,
            fill: 'both',
          }
        );
        if (idx === 0) {
          anim.onfinish = () => {
            if (modeRef.current === 'hero') startSway();
          };
        }
      });

      // Hint
      hintRef.current?.animate([{ opacity: 0 }, { opacity: 0.85 }], {
        duration: 600,
        delay: 1800,
        easing: EASE_DEFAULT,
        fill: 'both',
      });
    };

    const plateLoaded = new Promise<void>((resolve) => {
      const img = plateRef.current;
      if (!img || img.complete) {
        resolve();
        return;
      }
      const done = () => resolve();
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
    });

    const fontsReady = document.fonts?.ready ? document.fonts.ready.then(() => undefined) : Promise.resolve();

    Promise.race([Promise.all([fontsReady, plateLoaded]), sleep(2500)]).then(() => {
      requestAnimationFrame(runEntrance);
    });

    const failsafe = setTimeout(runEntrance, 4000);

    // Preload transition video as Blob
    let cancelled = false;
    fetch(TRANS_URL)
      .then((res) => {
        if (!res.ok) throw new Error('fetch failed');
        return res.blob();
      })
      .then((blob) => {
        if (cancelled) return;
        const url = URL.createObjectURL(blob);
        transBlobUrlRef.current = url;
        if (transRef.current) {
          transRef.current.src = url;
        }
      })
      .catch(() => {
        if (cancelled) return;
        if (transRef.current) {
          transRef.current.src = TRANS_URL;
        }
      });

    const onResize = () => {
      frameRef.current?.classList.remove('glide');
      place(modeRef.current);
    };
    window.addEventListener('resize', onResize);

    const onWheel = (e: WheelEvent) => {
      if (modalOpenRef.current) return;
      e.preventDefault();
      if (busyRef.current) return;
      const now = performance.now();
      if (now < wheelLockUntilRef.current) return;
      if (Math.abs(e.deltaY) < 18) return;

      wheelLockUntilRef.current = now + 900;
      if (e.deltaY > 0) {
        if (modeRef.current === 'hero') toCase();
        else goNextCase();
      } else if (e.deltaY < 0) {
        if (modeRef.current === 'case') goPrevCase();
      }
    };
    window.addEventListener('wheel', onWheel, { passive: false });

    const onTouchStart = (e: TouchEvent) => {
      if (modalOpenRef.current) return;
      const t = e.touches[0];
      if (!t) return;
      touchStartRef.current = { x: t.clientX, y: t.clientY };
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (modalOpenRef.current || !touchStartRef.current || busyRef.current) {
        touchStartRef.current = null;
        return;
      }
      const t = e.changedTouches[0];
      if (!t) return;
      const dx = t.clientX - touchStartRef.current.x;
      const dy = t.clientY - touchStartRef.current.y;
      touchStartRef.current = null;

      if (Math.abs(dy) >= 40 && Math.abs(dy) >= Math.abs(dx)) {
        if (dy < 0) {
          if (modeRef.current === 'hero') toCase();
          else goNextCase();
        } else if (modeRef.current === 'case') {
          goPrevCase();
        }
      } else if (Math.abs(dx) >= 40 && modeRef.current === 'case') {
        if (dx < 0) goNextCase();
        else goPrevCase();
      }
    };
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && modalOpenRef.current) {
        setModalMode(null);
        return;
      }
      if (modalOpenRef.current || busyRef.current) return;

      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        if (modeRef.current === 'hero') toCase();
        else goNextCase();
      } else if (e.key === 'ArrowRight') {
        if (modeRef.current === 'case') {
          e.preventDefault();
          goNextCase();
        }
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp' || e.key === 'ArrowLeft') {
        if (modeRef.current === 'case') {
          e.preventDefault();
          goPrevCase();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      cancelled = true;
      clearTimeout(failsafe);
      mq.removeEventListener('change', onMq);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKeyDown);
      if (transBlobUrlRef.current) {
        URL.revokeObjectURL(transBlobUrlRef.current);
      }
    };
  }, [goNextCase, goPrevCase, place, startSway, toCase]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('akbarislomxonov9@gmail.com').catch(() => {});
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <div className="stage" ref={stageRef}>
      <div className="frame d-fade" ref={frameRef}>
        <img
          ref={plateRef}
          className="plate"
          src={PLATE_URL}
          alt="Haldoren standing in green studio holding a retro brick phone and silver laptop"
          referrerPolicy="no-referrer"
        />

        <svg
          ref={wmRef}
          className="wm pre"
          viewBox="0 0 1440 260"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="wm-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="0.5" stopColor="#f1f5f3" stopOpacity="0.9" />
              <stop offset="1" stopColor="#d7e6de" stopOpacity="0.28" />
            </linearGradient>
          </defs>
          <text
            x="14"
            y="214"
            textLength="1412"
            lengthAdjust="spacingAndGlyphs"
            fill="url(#wm-grad)"
          >
            HALDOREN
          </text>
        </svg>

        <img
          ref={cutRef}
          className="cut"
          src={CUT_URL}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
        />

        <div
          ref={badgeRef}
          className={`badge pre${badgeHovered ? ' is-hovered' : ''}`}
          aria-label="Developer ID Badge"
        >
          <DeveloperCard
            isHovered={badgeHovered}
            onHitEnter={handleBadgeEnter}
            onHitLeave={handleBadgeLeave}
            withHit
          />
        </div>

        <div ref={scriptRef} className="script pre" aria-hidden="true">
          motion-design
        </div>

        <video
          ref={transRef}
          className="trans"
          muted
          playsInline
          preload="auto"
          crossOrigin="anonymous"
          onLoadedData={() => {
            transReadyRef.current = true;
          }}
        />

        <img
          ref={caseplateRef}
          className="caseplate"
          src={CASEPLATE_URL}
          alt="Silver laptop centered in studio spotlight"
          referrerPolicy="no-referrer"
        />

        <div ref={screenRef} className="screen">
          {CASES.map((c, idx) => (
            <video
              key={c.title}
              ref={(el) => {
                caseVideoRefs.current[idx] = el;
              }}
              src={c.video}
              crossOrigin="anonymous"
              muted
              loop
              playsInline
              preload={idx === 0 ? 'auto' : 'none'}
            />
          ))}
          <div ref={flashRef} className="flash" />
        </div>

        <button
          type="button"
          className="screen-hit"
          aria-label="Next case study"
          onClick={goNextCase}
        />
      </div>

      {/* Viewport-pinned UI */}
      <div className="ui">
        <button
          type="button"
          ref={(el) => {
            tagRefs.current[0] = el;
          }}
          className="tag t1 pre"
          onClick={() => {
            if (modeRef.current === 'case') toHero();
          }}
        >
          my studio
        </button>

        <button
          type="button"
          ref={(el) => {
            tagRefs.current[1] = el;
          }}
          className="tag t2 pre"
          onClick={() => {
            if (modeRef.current === 'hero') toCase();
          }}
        >
          portfolio
        </button>

        <a
          ref={(el) => {
            tagRefs.current[2] = el;
          }}
          href="#contacts"
          className="tag t3 pre"
          onClick={(e) => {
            e.preventDefault();
            setInquirySent(false);
            setModalMode('contacts');
          }}
        >
          contacts
        </a>

        <a
          ref={(el) => {
            tagRefs.current[3] = el;
          }}
          href="#discuss"
          className="tag t4 pre"
          onClick={(e) => {
            e.preventDefault();
            setInquirySent(false);
            setModalMode('discuss');
          }}
        >
          discuss a project
        </a>

        <button
          type="button"
          className="logo"
          onClick={toHero}
          aria-label="Return to Haldoren studio hero"
        >
          HALDOREN
        </button>

        {/* Mobile-only hero wordmark, script, and cloned developer badge */}
        <div className="m-only m-wm pre" ref={mWmRef} aria-hidden="true">
          <svg viewBox="0 0 1440 240">
            <defs>
              <linearGradient id="m-wm-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
                <stop offset="0.5" stopColor="#f1f5f3" stopOpacity="0.9" />
                <stop offset="1" stopColor="#d7e6de" stopOpacity="0.3" />
              </linearGradient>
            </defs>
            <text
              x="10"
              y="210"
              textLength="1420"
              lengthAdjust="spacingAndGlyphs"
              fill="url(#m-wm-grad)"
            >
              HALDOREN
            </text>
          </svg>
        </div>

        <div className="m-only m-script pre" ref={mScriptRef} aria-hidden="true">
          motion-design
        </div>

        <div className="m-only m-badge" ref={mBadgeWrapRef} aria-hidden="true">
          <div className="m-badge-scale">
            <div className="badge pre" ref={mBadgeInnerRef}>
              <DeveloperCard withHit={false} />
            </div>
          </div>
        </div>

        <div ref={hintRef} className="hint pre" aria-hidden="true">
          <div className="line" />
          <span>scroll into the work</span>
        </div>

        {/* Case UI */}
        <div ref={ticketRef} className="ticket">
          <div className="hole h-tl" />
          <div className="hole h-tr" />
          <div className="hole h-bl" />
          <div className="hole h-br" />
          <h2>{activeCase.title}</h2>
          <div className="rows">
            {activeCase.rows.map((row) => (
              <div className="t-row" key={row}>
                {row}
              </div>
            ))}
          </div>
        </div>

        <div ref={descRef} className="desc">
          <div className="k">{activeCase.key}</div>
          <p>{activeCase.text}</p>
          <div className="num">
            {String(caseIdx + 1).padStart(2, '0')} / {String(CASES.length).padStart(2, '0')}
          </div>
        </div>

        <button
          type="button"
          className={`nav-case prev${caseIdx === 0 ? ' dim' : ''}`}
          onClick={goPrevCase}
        >
          <span className="c" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </span>
          <span className="lbl">
            previous <br />
            case
          </span>
        </button>

        <button type="button" className="nav-case next" onClick={goNextCase}>
          <span className="c" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
          <span className="lbl">
            next <br />
            case
          </span>
        </button>
      </div>

      {/* Contacts / Discuss modal */}
      {modalMode && (
        <div
          className="studio-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={modalMode === 'contacts' ? 'Studio contacts' : 'Discuss a project'}
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalMode(null);
          }}
        >
          <div className="studio-modal">
            <div className="hole h-tl" />
            <div className="hole h-tr" />
            <div className="hole h-bl" />
            <div className="hole h-br" />

            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#11402c] m-0">
                  {modalMode === 'contacts' ? 'STUDIO DIRECTORY' : 'PROJECT BRIEF'}
                </p>
                <h3
                  className="text-3xl leading-none mt-1 m-0"
                  style={{ fontFamily: "'Anton', sans-serif" }}
                >
                  {modalMode === 'contacts' ? 'AKOW' : 'DISCUSS A PROJECT'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalMode(null)}
                className="w-8 h-8 rounded-full border border-[#11402c]/25 flex items-center justify-center text-sm font-bold text-[#0d0f0e] hover:bg-[#cfeee0] transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                ✕
              </button>
            </div>

            {modalMode === 'contacts' ? (
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between py-2 border-b-[1.5px] border-dotted border-[#2a2a2a]">
                  <span className="font-bold text-xs tracking-wider opacity-70">ROLE</span>
                  <span className="font-semibold">Full-Stack &amp; Motion Developer</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b-[1.5px] border-dotted border-[#2a2a2a]">
                  <span className="font-bold text-xs tracking-wider opacity-70">TELEGRAM</span>
                  <span className="font-semibold">@Islomxonow</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b-[1.5px] border-dotted border-[#2a2a2a]">
                  <span className="font-bold text-xs tracking-wider opacity-70">EMAIL</span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="font-semibold underline underline-offset-2 hover:text-[#11402c] cursor-pointer bg-transparent border-0 p-0"
                  >
                    {copiedEmail ? 'COPIED!' : 'akbarislomxonov9@gmail.com'}
                  </button>
                </div>
              </div>
            ) : inquirySent ? (
              <div className="py-4 text-sm">
                <p className="font-semibold text-[#11402c] m-0">
                  Brief received — Akow will respond within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setModalMode(null)}
                  className="mt-4 px-4 py-2 bg-[#11402c] text-white text-xs font-bold tracking-wider uppercase cursor-pointer border-0"
                >
                  Back to studio
                </button>
              </div>
            ) : (
              <form
                className="space-y-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  setInquirySent(true);
                }}
              >
                <div>
                  <label className="block text-[11px] font-bold tracking-wider uppercase mb-1">
                    Your name
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Alex Mercer"
                    className="w-full px-3 py-2 text-sm border border-[#11402c]/30 bg-[#f6faf8] text-[#0d0f0e] focus:outline-none focus:border-[#11402c]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold tracking-wider uppercase mb-1">
                    Project scope
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Interactive web experience, motion system, or full-stack build..."
                    className="w-full px-3 py-2 text-sm border border-[#11402c]/30 bg-[#f6faf8] text-[#0d0f0e] focus:outline-none focus:border-[#11402c] resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#11402c] hover:bg-[#1a5a40] text-white text-xs font-bold tracking-[0.12em] uppercase transition-colors cursor-pointer border-0"
                >
                  Send inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

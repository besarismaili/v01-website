"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type Layer = { label: string; src: string; poster: string; note: string };

type Props = {
  title: string;
  craft: string;
  layers: readonly Layer[];
};

// One shot, shown one layer at a time: plate, track, block, character, final.
// It plays through the layers by itself while it is on screen. Picking a layer
// stops the tour and loops that layer. The clips share the same frames, so a
// switch keeps the moment and only the layer changes. Only the visible clip
// plays, so phones decode one video at a time.
export default function LayerStepper({ title, craft, layers }: Props) {
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0);
  const [near, setNear] = useState(false);
  const [playing, setPlaying] = useState(true);
  const root = useRef<HTMLElement>(null);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const touring = useRef(true);
  const inView = useRef(false);
  const wantsPlay = useRef(true);
  const activeRef = useRef(0);

  const start = useCallback((i: number, at: number) => {
    const v = vids.current[i];
    if (!v) return;
    const show = () => {
      if (activeRef.current !== i) return;
      setShown(i);
      vids.current.forEach((o, n) => {
        if (n !== i) o?.pause();
      });
      if (wantsPlay.current && inView.current) v.play().catch(() => {});
    };
    if (v.readyState >= 2 && Math.abs(v.currentTime - at) < 0.02) {
      show();
      return;
    }
    v.addEventListener(v.readyState >= 1 ? "seeked" : "loadeddata", show, { once: true });
    if (v.readyState >= 1) v.currentTime = at;
    else v.load();
  }, []);

  const go = useCallback(
    (i: number, at: number) => {
      activeRef.current = i;
      setActive(i);
      start(i, at);
    },
    [start],
  );

  const pick = (i: number) => {
    touring.current = false;
    if (i === activeRef.current) return;
    go(i, vids.current[activeRef.current]?.currentTime ?? 0);
  };

  const onEnded = (i: number) => {
    if (i !== activeRef.current) return;
    if (touring.current) {
      go((i + 1) % layers.length, 0);
      return;
    }
    const v = vids.current[i];
    if (v) {
      v.currentTime = 0;
      v.play().catch(() => {});
    }
  };

  const toggle = () => {
    const next = !wantsPlay.current;
    wantsPlay.current = next;
    setPlaying(next);
    const v = vids.current[activeRef.current];
    if (next) v?.play().catch(() => {});
    else v?.pause();
  };

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      wantsPlay.current = false;
      setPlaying(false);
    }
    // Load the clips shortly before the shot scrolls in.
    const load = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          load.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    const view = new IntersectionObserver(
      ([e]) => {
        inView.current = e.isIntersecting;
        const v = vids.current[activeRef.current];
        if (e.isIntersecting && wantsPlay.current) v?.play().catch(() => {});
        else v?.pause();
      },
      { threshold: 0.35 },
    );
    load.observe(el);
    view.observe(el);
    return () => {
      load.disconnect();
      view.disconnect();
    };
  }, []);

  return (
    <figure className="layers" ref={root}>
      <figcaption className="layers__cap">
        <h3 className="layers__title">{title}</h3>
        <span className="layers__craft">{craft}</span>
      </figcaption>
      <div className="layers__frame">
        {layers.map((l, i) => (
          <video
            key={l.src}
            ref={(el) => {
              vids.current[i] = el;
            }}
            className={i === shown ? "is-shown" : ""}
            src={near ? l.src : undefined}
            poster={near || i === 0 ? l.poster : undefined}
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            aria-label={`${title}, ${l.label.toLowerCase()}`}
            aria-hidden={i !== shown}
            onLoadedData={() => {
              if (i === activeRef.current && inView.current && wantsPlay.current) vids.current[i]?.play().catch(() => {});
            }}
            onEnded={() => onEnded(i)}
          />
        ))}
        <button type="button" className="layers__play" onClick={toggle}>
          {playing ? "Pause" : "Play"}
        </button>
      </div>
      <div className="layers__steps" role="group" aria-label={`Layers of ${title}`}>
        {layers.map((l, i) => (
          <button key={l.label} type="button" aria-pressed={i === active} onClick={() => pick(i)}>
            {l.label}
          </button>
        ))}
      </div>
      <p className="layers__note">{layers[active].note}</p>
    </figure>
  );
}

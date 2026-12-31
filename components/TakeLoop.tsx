"use client";

import { useEffect, useRef, useState } from "react";

export type Take = { src: string; poster: string; caption: string; alt: string };

// A short silent take that loops while it is on screen. A click stops or
// starts it. With reduced motion it waits for the click. Phones only load and
// decode the clips that are in view.
export default function TakeLoop({ src, poster, caption, alt }: Take) {
  const video = useRef<HTMLVideoElement>(null);
  const wants = useRef(true);
  const [near, setNear] = useState(false);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      wants.current = false;
      setPlaying(false);
    }
    const view = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          if (wants.current) v.play().catch(() => {});
        } else v.pause();
      },
      { threshold: 0.25 },
    );
    view.observe(v);
    return () => view.disconnect();
  }, []);

  // The first play has to wait until the clip has its source.
  useEffect(() => {
    if (near && wants.current) video.current?.play().catch(() => {});
  }, [near]);

  const toggle = () => {
    setNear(true);
    wants.current = !wants.current;
    setPlaying(wants.current);
    if (wants.current) video.current?.play().catch(() => {});
    else video.current?.pause();
  };

  return (
    <figure className="take">
      <button type="button" className="take__frame" onClick={toggle} aria-label={`${playing ? "Pause" : "Play"}: ${alt}`}>
        <video
          ref={video}
          src={near ? src : undefined}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          aria-hidden="true"
        />
        {!playing && <span className="take__state" aria-hidden="true">Play</span>}
      </button>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

"use client";

import { useRef, useState } from "react";

const controlClass =
  "rounded-full bg-black/55 px-4 py-2 text-[13px] font-semibold text-white backdrop-blur hover:bg-black/75";

export default function BrandFilm() {
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);

  const toggleMute = () => {
    if (!video.current) return;
    video.current.muted = !muted;
    setMuted(!muted);
  };

  return (
    <section className="bg-white pb-28 md:pb-40">
      <div className="wrap">
        <div className="reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-brand">Brand Film</p>
            <h2 className="h-section mt-4">
              Cities run on data.
              <br />
              Atlas makes it visible.
            </h2>
          </div>
          <p className="text-[17px] font-semibold text-ink-2">Atlas in 40 seconds</p>
        </div>
        <div
          className="reveal relative mt-12 overflow-hidden rounded-[28px] bg-navy"
          style={{ transitionDelay: "100ms" }}
        >
          <video
            ref={video}
            className="aspect-video w-full object-cover"
            src="/media/atlas/brand.mp4"
            poster="/media/atlas/brand-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Atlas in 40 seconds"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
          <div className="absolute bottom-5 right-5 flex gap-2">
            <button
              type="button"
              onClick={() => (playing ? video.current?.pause() : video.current?.play())}
              className={controlClass}
            >
              {playing ? "Pause" : "Play"}
            </button>
            <button type="button" onClick={toggleMute} className={controlClass}>
              {muted ? "Unmute" : "Mute"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

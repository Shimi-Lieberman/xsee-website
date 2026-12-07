"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";

export default function FounderPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  async function play() {
    const video = videoRef.current;
    if (!video) return;
    setFailed(false);
    setLoading(true);
    if (video.ended) video.currentTime = 0;
    try {
      await video.play();
    } catch {
      setFailed(true);
      setLoading(false);
    }
  }

  return (
    <div className="xsee-founder-player">
      <video
        ref={videoRef}
        className="xsee-founder-video"
        controls={started}
        playsInline
        preload="none"
        poster="/videos/xsee-founder-cover-v2.png"
        width={1280}
        height={720}
        onPlaying={() => { setPlaying(true); setStarted(true); setLoading(false); }}
        onPause={() => { setPlaying(false); setLoading(false); }}
        onEnded={() => { setPlaying(false); setLoading(false); }}
        onError={() => { setFailed(true); setLoading(false); }}
        aria-label="Xsee founder message"
      >
        <source src="/videos/xsee-founder-refined-v2.mp4" type="video/mp4" />
        Your browser does not support HTML video. <a href="/videos/xsee-founder-refined-v2.mp4">Download the founder video</a>.
      </video>
      {!playing && (
        <div className="xsee-founder-cover">
          {/* The cover stays mounted while loading, paused and ended. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/videos/xsee-founder-cover-v2.png" alt="Xsee — Trust nothing. Prove everything." width={1280} height={720} />
          <button type="button" className="xsee-founder-play" onClick={() => void play()} disabled={loading} aria-label={started ? "Resume founder video" : "Play founder video"}>
            <Play aria-hidden="true" fill="currentColor" size={18} />
            {loading ? "Loading…" : failed ? "Try again" : started ? "Continue watching" : "Watch the founder message"}
          </button>
          {failed && <p role="status" className="xsee-founder-error">The video could not load. Please try again.</p>}
        </div>
      )}
    </div>
  );
}

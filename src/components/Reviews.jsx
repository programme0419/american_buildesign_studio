import { useEffect, useRef, useState } from "react";
import { reviews } from "../data.js";

const SPEED = 55; // pixels per second, right to left
const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function ReviewCard({ review, copy }) {
  return (
    <article className="review-card" aria-hidden={copy || undefined}>
      <div className="review-topic">{review.topic}</div>
      <p className="review-copy">{review.text}</p>
      <div className="review-author">{review.author || "Sample feedback · Not a real testimonial"}</div>
    </article>
  );
}

export default function Reviews() {
  const windowRef = useRef(null);
  const trackRef = useRef(null);
  // Visitors who prefer reduced motion start paused and can press play.
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  const playingRef = useRef(playing);
  playingRef.current = playing;
  // Animation values live in a ref so that frames don't re-render React.
  const motion = useRef({ offset: 0, nudge: 0, width: 0, hover: false, dragX: null }).current;

  const paint = () => {
    if (!motion.width) return;
    motion.offset = ((motion.offset % motion.width) + motion.width) % motion.width;
    trackRef.current.style.transform = `translate3d(${-motion.offset}px,0,0)`;
  };

  useEffect(() => {
    const track = trackRef.current;
    let frame = 0;
    let last = 0;

    // The cards are rendered twice; one set's width is the loop length.
    const measure = () => {
      const progress = motion.width ? motion.offset / motion.width : 0;
      motion.width = track.children[reviews.length].offsetLeft - track.children[0].offsetLeft;
      motion.offset = progress * motion.width;
      paint();
    };
    const tick = (now) => {
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      const step = motion.nudge * (1 - Math.exp(-dt * 9));
      motion.nudge = Math.abs(motion.nudge - step) < 0.3 ? 0 : motion.nudge - step;
      const gliding = playingRef.current && !motion.hover && motion.dragX === null;
      if (gliding || step) {
        motion.offset += step + (gliding ? SPEED * dt : 0);
        paint();
      }
      frame = requestAnimationFrame(tick);
    };

    const resize = new ResizeObserver(measure);
    resize.observe(track);
    // Only animate while the section is on screen.
    const visible = new IntersectionObserver((entries) => {
      cancelAnimationFrame(frame);
      if (entries.at(-1).isIntersecting) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    visible.observe(windowRef.current);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visible.disconnect();
    };
  }, []);

  const move = (direction) => {
    const distance = (direction * motion.width) / reviews.length;
    if (prefersReducedMotion() && !playing) {
      motion.offset += distance;
      paint();
    } else {
      motion.nudge += distance;
    }
  };
  const endDrag = () => {
    motion.dragX = null;
  };

  return (
    <section className="reviews-section" id="reviews" aria-labelledby="reviews-title">
      <div className="wrap">
        <div className="reviews-heading">
          <div>
            <p className="eyebrow">SITE FEEDBACK</p>
            <h2 id="reviews-title">A better way to explore your project.</h2>
          </div>
          <div className="review-controls">
            <button className="carousel-btn" type="button" aria-label="Previous review" onClick={() => move(-1)}>‹</button>
            <button
              className="carousel-btn toggle-btn"
              type="button"
              aria-label={playing ? "Pause reviews" : "Play reviews"}
              onClick={() => setPlaying(!playing)}
            >
              {playing ? "❚❚" : "▶"}
            </button>
            <button className="carousel-btn" type="button" aria-label="Next review" onClick={() => move(1)}>›</button>
          </div>
        </div>
        <div
          className="review-window"
          ref={windowRef}
          onPointerEnter={(e) => { if (e.pointerType === "mouse") motion.hover = true; }}
          onPointerLeave={() => { motion.hover = false; }}
          onPointerDown={(e) => {
            if (e.button) return;
            motion.dragX = e.clientX;
            motion.nudge = 0;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (motion.dragX === null) return;
            motion.offset -= e.clientX - motion.dragX;
            motion.dragX = e.clientX;
            paint();
          }}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <div className="review-track" ref={trackRef}>
            {reviews.map((r) => <ReviewCard key={r.text} review={r} />)}
            {reviews.map((r) => <ReviewCard key={`copy-${r.text}`} review={r} copy />)}
          </div>
        </div>
      </div>
    </section>
  );
}

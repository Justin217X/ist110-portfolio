import { useEffect, useRef, useState } from 'react';

export default function HorizontalScroller({ children, label, seeAllHref }) {
  const trackRef = useRef(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoNext, setCanGoNext] = useState(true);

  function updateArrows() {
    const track = trackRef.current;
    if (!track) return;
    setCanGoBack(track.scrollLeft > 8);
    setCanGoNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 8);
  }

  useEffect(() => {
    updateArrows();
    const observer = new ResizeObserver(updateArrows);
    if (trackRef.current) observer.observe(trackRef.current);
    return () => observer.disconnect();
  }, []);

  function scroll(direction) {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({
      left: direction * Math.max(250, track.clientWidth * 0.75),
      behavior: 'smooth',
    });
  }

  return (
    <div className="horizontal-scroller">
      <div className="scroller-controls">
        <span className="scroll-hint">Scroll to see more</span>
        {seeAllHref && (
          <a className="secondary-button scroller-see-all" href={seeAllHref}>
            See all {label}
          </a>
        )}
        <div className="scroller-buttons">
          <button
            type="button"
            aria-label={`Scroll ${label} left`}
            onClick={() => scroll(-1)}
            disabled={!canGoBack}
          >
            ‹
          </button>
          <button
            type="button"
            aria-label={`Scroll ${label} right`}
            onClick={() => scroll(1)}
            disabled={!canGoNext}
          >
            ›
          </button>
        </div>
      </div>
      <div className="scroller-window">
        <div
          className="scroller-track"
          ref={trackRef}
          onScroll={updateArrows}
          onLoad={updateArrows}
        >
          {children}
        </div>
        {canGoBack && (
          <button
            type="button"
            className="scroll-edge scroll-edge-left"
            onClick={() => scroll(-1)}
            aria-label={`Scroll ${label} to see previous items`}
          >
            ‹
          </button>
        )}
        {canGoNext && (
          <button
            type="button"
            className="scroll-edge"
            onClick={() => scroll(1)}
            aria-label={`Scroll ${label} to see more`}
          >
            ›
          </button>
        )}
      </div>
    </div>
  );
}

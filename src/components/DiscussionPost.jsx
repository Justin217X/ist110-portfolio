import { useEffect, useRef, useState } from 'react';
import Markdown from 'react-markdown';
import './discussion-content.css';

// External references open in a new tab.
const markdownComponents = {
  a({ href, children, ...props }) {
    const external =
      href?.startsWith('http://') || href?.startsWith('https://');

    return (
      <a
        {...props}
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    );
  },
};

export default function DiscussionPost({ discussion, selected = false }) {
  const [expanded, setExpanded] = useState(selected);
  const entryRef = useRef(null);

  // Expand and scroll to the selected discussion.
  useEffect(() => {
    if (!selected) return;
    setExpanded(true);
    const frame = requestAnimationFrame(() => {
      entryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => cancelAnimationFrame(frame);
  }, [selected]);
  return (
    <article className="discussion-entry" ref={entryRef}>
      <button
        type="button"
        className="discussion-toggle"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
      >
        <span className="meta">{discussion.lesson}</span>
        <span>
          <span className="discussion-title">{discussion.title}</span>
          {!expanded && (
            <span className="discussion-teaser" style={{ display: 'block' }}>
              Read discussion and reflection
            </span>
          )}
        </span>
        <span>{expanded ? '−' : '+'}</span>
      </button>
      {expanded && (
        <div className="discussion-expanded">
          <section>
            <h4>Discussion Prompt</h4>
            <div className="discussion-content">
              <Markdown components={markdownComponents}>
                {discussion.prompt}
              </Markdown>
            </div>
          </section>
          <section>
            <h4>My Response</h4>
            <div className="discussion-content">
              <Markdown components={markdownComponents}>
                {discussion.response}
              </Markdown>
            </div>
          </section>
          <section>
            <h4>Skills Acquired</h4>
            <p>{discussion.skills.join(', ')}</p>
          </section>
          <section>
            <h4>Reflection</h4>
            <div className="discussion-content">
              <Markdown components={markdownComponents}>
                {discussion.reflection}
              </Markdown>
            </div>
          </section>
        </div>
      )}
    </article>
  );
}
